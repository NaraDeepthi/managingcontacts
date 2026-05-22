import { useForm } from "react-hook-form";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  status: "Active" | "Inactive";
}

interface Props {
  onSubmit: (data: FormData) => void;
}

const ContactForm = ({
  onSubmit,
}: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  return (
    <form
      onSubmit={handleSubmit(
        onSubmit
      )}
      className="space-y-5"
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <input
            placeholder="First Name"
            className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register(
              "firstName",
              {
                required:
                  "Required",
              }
            )}
          />

          <p className="text-red-500 text-sm mt-1">
            {
              errors.firstName
                ?.message
            }
          </p>
        </div>

        <div>
          <input
            placeholder="Last Name"
            className="w-full border border-slate-300 rounded-xl p-3"
            {...register(
              "lastName",
              {
                required:
                  "Required",
              }
            )}
          />

          <p className="text-red-500 text-sm mt-1">
            {
              errors.lastName
                ?.message
            }
          </p>
        </div>
      </div>

      <input
        placeholder="Email Address"
        className="w-full border border-slate-300 rounded-xl p-3"
        {...register("email", {
          required: "Required",
        })}
      />

      <input
        placeholder="Phone Number"
        className="w-full border border-slate-300 rounded-xl p-3"
        {...register("phone", {
          required: "Required",
        })}
      />

      <input
        placeholder="Company Name"
        className="w-full border border-slate-300 rounded-xl p-3"
        {...register("company", {
          required: "Required",
        })}
      />

      <select
        className="w-full border border-slate-300 rounded-xl p-3"
        {...register("status")}
      >
        <option value="Active">
          Active
        </option>

        <option value="Inactive">
          Inactive
        </option>
      </select>

      <button className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-semibold">
        Save Contact
      </button>
    </form>
  );
};

export default ContactForm;