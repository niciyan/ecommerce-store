"use client";
import React, { useEffect, useState } from "react";

export const formatter = new Intl.NumberFormat("jp-JP", {
  style: "currency",
  currency: "JPY",
});

interface Props {
  value?: string | number;
}

const Currency = ({ value }: Props) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }
  return <div className="font-semibold">{formatter.format(Number(value))}</div>;
};

export default Currency;
