"use client";

import Button from "./Button";
import { FcGoogle } from "react-icons/fc";

interface GoogleButtonProps {
  onClick?: () => void;
}

export default function GoogleButton({ onClick }: GoogleButtonProps) {
  return (
    <Button variant="outline" size="lg" icon={<FcGoogle size={18} />} onClick={onClick}>
      Masuk dengan Google
    </Button>
  );
}
