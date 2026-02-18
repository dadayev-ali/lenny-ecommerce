'use client';
import { useForm } from 'react-hook-form';
import React, { useEffect, useState } from 'react';
import useLoginModalStore from '@/store/loginModal';
import { loginUser } from '@/actions/auth';
import toast from 'react-hot-toast';

const LoginModal = () => {
  const [loading, setLoading] = useState(false);
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm();

  const onSubmit = async (data) => {
    if (!loading) {
      setLoading(true);
      const toastId = toast.loading('Loading...');
      const resp = await loginUser(data.email, data.password);
      const { errorMessage } = resp;

      if (errorMessage) {
        toast.error(errorMessage, {
          id: toastId,
        });
      } else {
        toast.success('Logged Successfully', {
          id: toastId,
        });
        setLoginModalActive(false);
      }
      setLoading(false);
    }
  };

  const isLoginModalActive = useLoginModalStore((state) => state.isLoginModalActive);

  const setLoginModalActive = useLoginModalStore((state) => state.setLoginModalActive);

  useEffect(() => {
    if (isLoginModalActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isLoginModalActive]);

  if (!isLoginModalActive) {
    return;
  }

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[99] h-screen w-full bg-black-100/20"
        onClick={() => setLoginModalActive(false)}></div>
      <div className="fixed left-1/2 top-1/2 z-[100] w-full max-w-[400px] -translate-x-1/2 -translate-y-1/2 bg-transparent px-2">
        <div className="relative h-fit w-full rounded-lg bg-white p-6">
          <div className="flex flex-col">
            <div className="mb-6 mt-2 text-xl font-semibold text-black-100 md:mb-8 md:text-2xl">Sign In</div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-base font-semibold text-black-100">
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
                {errors.email?.type == 'required' && <div className="text-sm font-medium text-red-100">Fill the blank</div>}
                {errors.email?.type == 'pattern' && <div className="text-sm font-medium text-red-100">Düzgün e-mail adresi yazın</div>}
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <label
                  htmlFor="pass"
                  className="text-base font-semibold text-black-100">
                  Password
                </label>
                <input
                  type="password"
                  id="pass"
                  className="font-sm h-[46px] w-full rounded-xl bg-darkGrey-100 px-4 font-medium"
                  placeholder="Enter your password"
                  {...register('password', {
                    required: true,
                  })}
                />
                {errors.password?.type == 'required' && <div className="text-sm font-medium text-red-100">Fill the blank</div>}
              </div>
              <div className="mt-2 flex cursor-pointer justify-end md:mt-4">
                <div className="text-xs font-medium text-green-300 md:text-sm">Getting Trouble?</div>
              </div>
              <button
                type="submit"
                className="mt-6 w-full cursor-pointer rounded-lg bg-green-100 py-[11px] text-center text-base font-semibold text-white md:mt-8">
                Sign In
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginModal;
