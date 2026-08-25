"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiClient } from "@lumi/shared";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
};

type FieldConfig = {
  name: keyof FormValues;
  label: string;
  type: string;
  span2?: boolean;
};

const FIELDS: FieldConfig[] = [
  { name: "firstName", label: "First name", type: "text" },
  { name: "lastName", label: "Last name", type: "text" },
  { name: "email", label: "Email", type: "email", span2: true },
  { name: "phone", label: "Phone", type: "tel", span2: true },
  { name: "password", label: "Password", type: "password" },
  { name: "confirmPassword", label: "Confirm", type: "password" },
];

const INITIAL_VALUES: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterForm() {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (values.password !== values.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    setIsSubmitting(true);

    try {
      await apiClient.auth.register({
        email: values.email,
        password: values.password,
        first_name: values.firstName,
        last_name: values.lastName,
        phone: values.phone || undefined,
      });
      router.push(`/auth/verify-email?email=${encodeURIComponent(values.email)}`);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "Unable to create your account. Please try again.";

      if (message === "Email đã được sử dụng") {
        router.push(`/auth/verify-email?email=${encodeURIComponent(values.email)}`);
        return;
      }

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-3.5">
        {FIELDS.map((field) => (
          <Input
            key={field.name}
            name={field.name}
            label={field.label}
            type={field.type}
            span2={field.span2}
            value={values[field.name]}
            onChange={handleChange}
            required={field.name !== "phone"}
            autoComplete={
              field.name === "firstName"
                ? "given-name"
                : field.name === "lastName"
                  ? "family-name"
                  : field.name === "confirmPassword"
                    ? "new-password"
                    : field.name
            }
          />
        ))}
      </div>
      <label className="my-5 flex cursor-pointer items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#4A343C]">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 accent-[#E0356F]"
          checked={acceptedTerms}
          onChange={(event) => setAcceptedTerms(event.target.checked)}
        />
        I agree to the Terms of Service and Privacy Policy
      </label>
      {error ? <p className="mb-4 text-sm text-[#B81C54]">{error}</p> : null}
      <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
      <div className="mt-4 text-center text-sm font-medium text-[#7C6670]">
        Already registered?{" "}
        <Link href="/auth/login" className="font-semibold text-[#E0356F]">
          Sign in
        </Link>
      </div>
    </form>
  );
}
