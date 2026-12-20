"use client";

import { useEffect, useState } from "react";
import { Qr } from "@/components/Qr";

export function MemberQr({ id }: { id: string }) {
  const [value, setValue] = useState(`PSF-MEMBER:${id}`);
  useEffect(() => {
    setValue(`${window.location.origin}/verify/${id}`);
  }, [id]);
  return <Qr value={value} />;
}
