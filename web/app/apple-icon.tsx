import { joMark } from "@/lib/jo-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return joMark(size.width, { square: true });
}
