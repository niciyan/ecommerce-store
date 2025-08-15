import React from "react";

export const formatter = new Intl.NumberFormat("jp-JP", {
  style: "currency",
  currency: "JPY",
});

interface Props {
  value?: string | number;
}

const Currency = ({ value }: Props) => {
  return <div className="font-semibold">{formatter.format(Number(value))}</div>;
};

export default Currency;
