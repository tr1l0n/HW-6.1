import {  Outlet } from "react-router";
import { AppBar } from "../AppBar";
import { Suspense } from "react";

export const SharedLayout = () => {
  return (
    <>
        <AppBar/>
          <main>
              <Suspense fallback={<div>loading...</div>}>
                <Outlet />
            </Suspense>
        </main>
    </>
  );
};
