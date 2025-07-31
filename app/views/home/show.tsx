import React from "react"
import { useContent } from "@thoughtbot/superglue";

export default function HomeShow() {
  const {
    body,
    footer,
  } = useContent();
  const { greet } = body as { greet: string };

  return (
    <>
      <h1>{ greet }</h1>
      <span>{ footer }</span>
    </>
  )
}
