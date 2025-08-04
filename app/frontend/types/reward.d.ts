import { FormProps } from "@javascript/components";

export interface Reward {
    id: number
    cost: number
    description: string
    status: "available" | "unavailable"
    imageUrl: string // Blob URL to the reward image or a fallback URL
    name: string
    redeemForm: FormProps
}
