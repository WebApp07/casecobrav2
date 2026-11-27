"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { OrderStatus } from "@prisma/client";
import { ChevronDown, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { updateOrderStatus } from "./actions";

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "awaiting_shipment", label: "Awaiting shipment" },
  { value: "shipped", label: "Shipped" },
  { value: "fulfilled", label: "Fulfilled" },
];

const StatusDropdown = ({
  id,
  orderStatus,
}: {
  id: string;
  orderStatus: OrderStatus;
}) => {
  const [isPending, startTransition] = useTransition();
  const [currentStatus, setCurrentStatus] = useState(orderStatus);

  const handleStatusChange = (status: OrderStatus) => {
    startTransition(async () => {
      try {
        await updateOrderStatus({ id, status });
        setCurrentStatus(status);
        toast.success("Order status updated");
      } catch {
        toast.error("Failed to update order status");
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          disabled={isPending}
          className="w-44 justify-between"
        >
          <span className="flex items-center gap-2">
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : null}
            {STATUS_OPTIONS.find((option) => option.value === currentStatus)
              ?.label ?? currentStatus}
          </span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {STATUS_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onSelect={() => handleStatusChange(option.value)}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default StatusDropdown;
