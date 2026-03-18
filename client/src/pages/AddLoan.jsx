import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { useLoanStore } from '../store/useLoanStore';

const loanSchema = z.object({
  lenderName: z.string().min(2, 'Lender name is required'),
  principalOutstanding: z.coerce.number().min(1, 'Principal must be greater than 0'),
  interestRateAnnual: z.coerce.number().min(0, 'Interest rate cannot be negative').max(100, 'Interest rate too high'),
  emiAmount: z.coerce.number().min(1, 'EMI must be greater than 0'),
  monthsRemaining: z.coerce.number().int().min(1, 'Must have at least 1 month remaining'),
});

export default function AddLoan() {
  const navigate = useNavigate();
  const { addLoan, isLoading, error } = useLoanStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loanSchema),
  });

  const onSubmit = async (data) => {
    try {
      await addLoan(data);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      <div className="max-w-2xl w-full flex justify-between items-center mb-8">
        <div>
           <Link to="/dashboard" className="text-blue-600 hover:text-blue-800 font-medium text-sm mb-2 inline-block">
             &larr; Back to Dashboard
           </Link>
           <h1 className="text-3xl font-bold text-gray-900">Add a Loan</h1>
           <p className="text-gray-500 mt-1">Enter your loan details accurately for correct debt calculations.</p>
        </div>
      </div>
      
      <div className="max-w-2xl w-full bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <form className="space-y-6 flex flex-col" onSubmit={handleSubmit(onSubmit)}>
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-100 rounded-md">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm/6 font-medium text-gray-900 text-left">
                Lender Name
              </label>
              <div className="mt-2">
                <input
                  {...register('lenderName')}
                  type="text"
                  placeholder="e.g. HDFC Bank Personal Loan"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                />
                {errors.lenderName && <p className="mt-1 text-sm text-red-600 text-left">{errors.lenderName.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm/6 font-medium text-gray-900 text-left">
                Principal Outstanding (₹)
              </label>
              <div className="mt-2">
                <input
                  {...register('principalOutstanding')}
                  type="number"
                  step="0.01"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                />
                {errors.principalOutstanding && <p className="mt-1 text-sm text-red-600 text-left">{errors.principalOutstanding.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm/6 font-medium text-gray-900 text-left">
                Annual Interest Rate (%)
              </label>
              <div className="mt-2">
                <input
                  {...register('interestRateAnnual')}
                  type="number"
                  step="0.01"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                />
                {errors.interestRateAnnual && <p className="mt-1 text-sm text-red-600 text-left">{errors.interestRateAnnual.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm/6 font-medium text-gray-900 text-left">
                Monthly EMI (₹)
              </label>
              <div className="mt-2 text-left">
                <input
                  {...register('emiAmount')}
                  type="number"
                  step="0.01"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                />
                {errors.emiAmount && <p className="mt-1 text-sm text-red-600 text-left">{errors.emiAmount.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm/6 font-medium text-gray-900 text-left">
                Months Remaining
              </label>
              <div className="mt-2 text-left">
                <input
                  {...register('monthsRemaining')}
                  type="number"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 sm:text-sm/6"
                />
                {errors.monthsRemaining && <p className="mt-1 text-sm text-red-600 text-left">{errors.monthsRemaining.message}</p>}
              </div>
            </div>
          </div>

          <div className="pt-4 mt-8 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || isLoading}
              className="flex justify-center rounded-md bg-blue-600 px-6 py-2 text-sm/6 font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
            >
              {(isSubmitting || isLoading) ? 'Saving...' : 'Add Loan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
