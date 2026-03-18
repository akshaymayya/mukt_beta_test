import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jsonwebtoken from 'jsonwebtoken';

const prisma = new PrismaClient();

const generateToken = (id) => {
  // Access tokens expire in 15 minutes as per requirements
  return jsonwebtoken.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '15m',
  });
};

const generateRefreshToken = (id) => {
  // Refresh tokens expire in 7 days
  return jsonwebtoken.sign({ id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: '7d',
  });
};

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        journeyStage: 'DEBT_TRAPPED' // Default 
      },
    });

    // Record Event
    await prisma.event.create({
      data: {
        userId: user.id,
        eventType: 'user_registered',
        metadata: { inviteCode }
      }
    });

    if (user) {
      const accessToken = generateToken(user.id);
      const refreshToken = generateRefreshToken(user.id);

      // Set refresh token in HTTP-only cookie
      res.cookie('jwt', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development', // Use secure cookies in production
        sameSite: 'strict', // Prevent CSRF attacks
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        journeyStage: user.journeyStage,
        token: accessToken
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (user && (await bcrypt.compare(password, user.passwordHash))) {
      const accessToken = generateToken(user.id);
      const refreshToken = generateRefreshToken(user.id);

      // Set refresh token in HTTP-only cookie
      res.cookie('jwt', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, 
      });

      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        journeyStage: user.journeyStage,
        token: accessToken
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};

export const logoutUser = (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  
  res.status(200).json({ message: 'User logged out' });
};

// Route to get a new access token using the refresh token from cookie
export const refreshToken = async (req, res, next) => {
  try {
      const token = req.cookies?.jwt;

      if (!token) {
        res.status(401);
        throw new Error('Not authorized, no refresh token');
      }

      const decoded = jsonwebtoken.verify(token, process.env.JWT_REFRESH_SECRET);
      
      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
      });

      if (!user) {
        res.status(401);
        throw new Error('User not found');
      }

      const accessToken = generateToken(user.id);

      res.json({ token: accessToken });

  } catch (error) {
    res.status(401);
    next(new Error('Not authorized, refresh token failed'));
  }
}
