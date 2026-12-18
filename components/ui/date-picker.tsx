"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";

interface DatePickerProps {
  label?: string;
  error?: string;
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  maxDate?: Date;
  disabled?: boolean;
  placeholder?: string;
  id?: string;
  className?: string;
}

export function DatePicker({
  label,
  error,
  value,
  onChange,
  maxDate,
  disabled,
  placeholder = "Select date",
  id,
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  // Convert null to undefined for react-day-picker v9+
  const selectedDate = value ?? undefined;
  const handleSelect = (date: Date | undefined) => {
    onChange?.(date ?? null);
  };

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="label-text" htmlFor={id}>
          {label}
        </label>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
<<<<<<< HEAD
=======
            type="button"
>>>>>>> 73567df7e83933c5c9f434b49b96876bc7501bc4
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal",
              !value && "text-foreground-muted",
              disabled && "opacity-50",
              className
            )}
            disabled={disabled}
          >
            {value ? format(value, "PPP") : placeholder}
            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" sideOffset={5}>
          <DayPicker
            mode="single"
<<<<<<< HEAD
            selected={value}
            onSelect={onChange}
            disabled={disabled ? true : maxDate ? { after: maxDate } : undefined}
            numberOfMonths={1}
            autoFocus
=======
            selected={selectedDate}
            onSelect={handleSelect}
            disabled={disabled ? true : maxDate ? { after: maxDate } : undefined}
            numberOfMonths={1}
>>>>>>> 73567df7e83933c5c9f434b49b96876bc7501bc4
            classNames={{
              root: "rounded-md",
              month: "space-y-4",
              month_caption: "text-sm font-medium text-foreground",
              button_previous: "hover:bg-background-alt rounded-md",
              button_next: "hover:bg-background-alt rounded-md",
              day: "w-9 h-9 p-0 text-sm rounded-md transition-colors",
              day_button: "w-full h-full",
              selected: "bg-accent text-accent-foreground hover:bg-accent/90",
              today: "bg-primary/10 text-primary font-medium",
              outside: "text-foreground-muted/40",
              disabled: "opacity-50 cursor-not-allowed",
              range_end: "bg-accent text-accent-foreground",
            }}
          />
        </PopoverContent>
      </Popover>
      {error && (
        <p className="mt-1.5 font-ui text-body-sm text-destructive flex items-center gap-1" role="alert">
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export default DatePicker;