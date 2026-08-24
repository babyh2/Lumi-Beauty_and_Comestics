"use client";

import { useState } from "react";
import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";

export type OrderActionType = "cancel" | "return";

const REASONS: Record<OrderActionType, string[]> = {
  cancel: [
    "Changed my mind",
    "Ordered wrong item or quantity",
    "Found a better price",
    "Delivery is taking too long",
  ],
  return: [
    "Don't want the item anymore",
    "Item doesn't match the description",
    "Item arrived damaged or defective",
    "Wrong item delivered",
  ],
};

const TITLES: Record<OrderActionType, string> = {
  cancel: "Cancel order",
  return: "Request return / refund",
};

export default function OrderActionModal({
  open,
  type,
  orderId,
  onConfirm,
  onClose,
}: {
  open: boolean;
  type: OrderActionType;
  orderId: string;
  onConfirm?: () => void;
  onClose: () => void;
}) {
  const [reasonIdx, setReasonIdx] = useState(0);
  const [done, setDone] = useState(false);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setDone(false);
      setReasonIdx(0);
    }, 200);
  };

  return (
    <Modal open={open} onClose={handleClose} title={TITLES[type]}>
      <p className="mb-5 text-sm text-[#7C6670]">Order {orderId} — please select a reason</p>
      <div className="mb-[22px] flex flex-col gap-2.5">
        {REASONS[type].map((label, i) => (
          <label
            key={label}
            className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#EFDCE1] p-[12px_14px]"
          >
            <input
              type="radio"
              name="orderReason"
              checked={reasonIdx === i}
              onChange={() => setReasonIdx(i)}
              className="m-0 h-[15px] w-[15px] accent-[#E0356F]"
            />
            <span className="text-sm font-medium text-[#1A1013]">{label}</span>
          </label>
        ))}
      </div>
      {done ? (
        <div className="mb-4 rounded-xl bg-[#E8F4EC] p-[12px_14px] text-[13.5px] font-semibold text-[#2E6B47]">
          Your request has been received. We&apos;ll follow up shortly.
        </div>
      ) : null}
      <div className="flex gap-3">
        <Button variant="outline" fullWidth onClick={handleClose}>
          Close
        </Button>
        <Button
          variant="primary"
          fullWidth
          disabled={done}
          onClick={() => {
            setDone(true);
            onConfirm?.();
          }}
        >
          Confirm
        </Button>
      </div>
    </Modal>
  );
}
