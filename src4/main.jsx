import "./index.css";
import {lazy,Suspense} from "react";
import { AuthSessionInitializer } from "./Session";

import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";
import { Protected } from "./Protected";
import { App } from "./App";

// import { AddForm } from "./AddForm";
// import { UpdateForm } from "./UpdateForm";

const Home = lazy(() => import("./Home"));
const Students = lazy(() => import("./Student"));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      {/* Initialize session */}
      <AuthSessionInitializer />

      <ToastContainer
        position="top-left"
        theme="colored"
        hideProgressBar={true}
        autoClose={2500}
      />

      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<Protected />}>
            <Route path="/dashboard" element={<App />}/>
            {/* <Route path="/add" element={<AddForm />} /> */}
            {/* <Route path="/update/:id" element={<UpdateForm />} /> */}
          </Route>

          <Route path="/logout" element={<Home />} />
        </Routes>
      </Suspense>
    </Router>
  </StrictMode>
);