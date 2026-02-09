"use client";

import { CountProvider, useCount } from "./CountContext";

export default function Home() {
  return (
    <CountProvider>
      <IncreaseButton />
      <ResetButton />
      <Display />
    </CountProvider>
  );
}

function IncreaseButton() {
  const { count, setCount } = useCount();

  return <button onClick={() => setCount(count + 1)}>+</button>;
}

function ResetButton() {
  const { setCount } = useCount();

  return <button onClick={() => setCount(0)}>Reset</button>;
}

function Display() {
  const { count } = useCount();

  return <h1>{count}</h1>;
}
