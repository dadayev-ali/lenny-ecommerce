'use client';
import { useForm } from 'react-hook-form';
import React, { useEffect, useState } from 'react';
import useRegisterModalActive from '@/store/registerModal';
import toast from 'react-hot-toast';
import { registerUser } from '@/actions/auth';

const SignUpModal = () => {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    if (!loading) {
      setLoading(true);
      const toastId = toast.loading('Loading...');
      const resp = await registerUser(data.name, data.email, data.password);
      const { errorMessage } = resp;

      if (errorMessage) {
        toast.error(errorMessage, {
          id: toastId,
        });
      } else {
        toast.success('Registered Successfully', {
          id: toastId,
        });
        setRegisterModalActive(false);
      }
      setLoading(false);
    }
  };

  const isRegisterModalActive = useRegisterModalActive((state) => state.isRegisterModalActive);

  const setRegisterModalActive = useRegisterModalActive((state) => state.setRegisterModalActive);

  useEffect(() => {
    if (isRegisterModalActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isRegisterModalActive]);

  if (!isRegisterModalActive) {
    return;
  }
  return (
    <div className="fixed left-0 top-0 z-[100] grid h-screen w-full place-items-center overflow-auto px-2">
      <div
        className="fixed left-0 top-0 z-[99] h-screen w-full bg-black-100/20"
        onClick={() => setRegisterModalActive(false)}></div>
      <div className="relative z-[100] w-full max-w-[400px] rounded-lg bg-white p-6">
        <div className="flex flex-col">
          <div className="mb-2 mt-2 text-xl font-semibold text-black-100 md:mb-4 md:text-2xl">Sign Up</div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="mt-4 text-base font-semibold text-black-100">
                Name
              </label>
              <input
                type="text"
                className="font-sm h-[46px] w-full rounded-xl bg-darkGrey-100 px-4 font-medium"
                placeholder="Enter your name"
                id="name"
                {...register('name', {
                  required: true,
                  pattern: /^[a-zA-Z]{2,30}$/g,
                  minLength: 2,
                  maxLength: 30,
                })}
              />
              {errors.name?.type == 'required' && <div className="text-sm font-medium text-red-100">Name is a required field</div>}
              {errors.name?.type == 'pattern' && <div className="text-sm font-medium text-red-100">Name should contain only letters</div>}
              {errors.name?.type == 'minLength' && <div className="text-sm font-medium text-red-100">Name should contain at least 2 characters</div>}
              {errors.name?.type == 'maxLength' && <div className="text-sm font-medium text-red-100">Name should contain max 30 characters</div>}
              <label
                htmlFor="email"
                className="mt-4 text-base font-semibold text-black-100">
                Phone Number or Email
              </label>
              <input
                type="email"
                id="email"
                className="font-sm h-[46px] w-full rounded-xl bg-darkGrey-100 px-4 font-medium"
                placeholder="Enter your email address"
                {...register('email', {
                  required: true,
                  pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g,
                })}
              />
              {errors.email?.type == 'required' && <div className="text-sm font-medium text-red-100">Email is a required field</div>}
              {errors.email?.type == 'pattern' && <div className="text-sm font-medium text-red-100">Please write a proper e-mail</div>}
              <label
                htmlFor="pass"
                className="mt-4 text-base font-semibold text-black-100">
                Password
              </label>
              <input
                type="password"
                id="pass"
                className="font-sm h-[46px] w-full rounded-xl bg-darkGrey-100 px-4 font-medium"
                placeholder="Enter your password"
                {...register('password', {
                  required: true,
                  pattern: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{6,30}$/g,
                  minLength: 6,
                  maxLength: 30,
                })}
              />
              {errors.password?.type == 'required' && <div className="text-sm font-medium text-red-100">Password is a required field</div>}
              {errors.password?.type == 'pattern' && <div className="text-sm font-medium text-red-100">Password should contain at least one letter and number</div>}
              {errors.minLength?.type == 'minLength' && <div className="text-sm font-medium text-red-100">Password should contain at least 6 symbols</div>}
              {errors.maxLength?.type == 'maxLength' && <div className="text-sm font-medium text-red-100">Password should contain max 30 symbols</div>}
            </div>
            <div className="mt-2 flex cursor-pointer justify-end md:mt-4">
              <div className="text-xs font-medium text-green-300 md:text-sm">Getting Trouble?</div>
            </div>
            <button
              type="submit"
              className="mt-6 w-full cursor-pointer rounded-lg bg-green-100 py-[11px] text-center text-base font-semibold text-white md:mt-8">
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpModal;
