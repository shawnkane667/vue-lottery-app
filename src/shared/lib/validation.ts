import { z } from 'zod'

export const REQUIRED_MESSAGE = "Обов'язкове поле"
export const PASSWORD_MIN_LENGTH = 6

export function requiredText() {
  return z.string({ required_error: REQUIRED_MESSAGE }).trim().min(1, REQUIRED_MESSAGE)
}

export function passwordRule() {
  return z
    .string({ required_error: REQUIRED_MESSAGE })
    .min(1, REQUIRED_MESSAGE)
    .min(PASSWORD_MIN_LENGTH, `Мінімум ${PASSWORD_MIN_LENGTH} символів`)
}

export const fieldStateProps = {
  props: (state: { touched: boolean; valid: boolean; errors: string[] }) => ({

    error: state.touched ? state.errors[0] : undefined,
    valid: state.touched && state.valid,
  }),
}
