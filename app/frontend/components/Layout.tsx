import React, { ReactNode } from "react";
import { useAppSelector } from "@javascript/store";
import { Toaster } from "@javascript/components/ui/sonner";
import { toast } from "sonner";

export const Layout = ({ children }: { children: ReactNode }) => {
  const flash = useAppSelector((state) => state.flash)

  const toastMap = {
    error: toast.error,
    success: toast.success,
    notice: toast.info
  }

  Object.entries(flash).forEach(([type, message]) => {
    if (message && toastMap[type as keyof typeof toastMap]) {
      toastMap[type as keyof typeof toastMap](message)
    }
  })

  return (
    <div>
      {children}
      <Toaster />
    </div>
  )
}
