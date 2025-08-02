import React from "react";
import Headers from "./_components/Header";

const provider = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <div>
    <Headers/>
    {children}
    </div>;
};

export default provider;
