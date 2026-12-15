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

interface DatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  value?: Date | undefined;
  onChange?: (date: Date | undefined) => void;
  maxDate?: Date;
  disabled?: boolean;
  placeholder?: string;
}

export function DatePicker({
  label,
  error,
  value,
  onChange,
  maxDate,
  disabled,
  placeholder = "Select date",
  ...props
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="label-text" htmlFor={props.id}>
          {label}
        </label>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={props.id}
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal",
              !value && "text-foreground-muted",
              disabled && "opacity-50"
            )}
            disabled={disabled}
            {...props}
          >
            {value ? format(value, "PPP") : placeholder}
            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" sideOffset={5}>
          <DayPicker
            mode="single"
            selected={value}
            onSelect={onChange}
            maxDate={maxDate}
            disabled={disabled}
            numberOfMonths={1}
            initialFocus
            classNames={{
              root: "rounded-md",
              month: "space-y-4",
              month_caption: "text-sm font-medium text-foreground",
              nav_button_previous: "hover:bg-background-alt rounded-md",
              nav_button_next: "hover:bg-background-alt rounded-md",
              day: "w-9 h-9 p-0 text-sm rounded-md transition-colors",
              day_button: "w-full h-full",
              day_selected: "bg-accent text-accent-foreground hover:bg-accent/90",
              day_today: "bg-primary/10 text-primary font-medium",
              day_outside: "text-foreground-muted/40",
              day_disabled: "opacity-50 cursor-not-allowed",
              day_range_end: "bg-accent text-accent-foreground",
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