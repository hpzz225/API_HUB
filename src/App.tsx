import { BrowserRouter, Route, Routes } from "react-router-dom";
import { routes } from "./router";
import { ConditionalRoute } from "./components/auth/conditional-route";
import { PublicRoute } from "./components/auth/public-route";
import SignalRListener from "./components/notification/signalRListener";

export default function App() {
  return (
    <BrowserRouter>
      <SignalRListener />
      <Routes>
        {routes.map((route, index) => {
          const Page = route.component;
          const Layout = route.layout;
          const layoutType = route.navbarType || "default";

          return (
            <Route
              key={index}
              path={route.path}
              element={
                route.condition ? (
                  <ConditionalRoute roles={route.roles}>
                    {Layout ? (
                      <Layout layout={layoutType}>
                        <Page />
                      </Layout>
                    ) : (
                      <div>
                        <Page />
                      </div>
                    )}
                  </ConditionalRoute>
                ) : route.public ? (
                  <PublicRoute>
                    {Layout ? (
                      <Layout layout={layoutType}>
                        <Page />
                      </Layout>
                    ) : (
                      <div>
                        <Page />
                      </div>
                    )}
                  </PublicRoute>
                ) : Layout ? (
                  <Layout layout={layoutType}>
                    <Page />
                  </Layout>
                ) : (
                  <div>
                    <Page />
                  </div>
                )
              }
            />
          );
        })}
      </Routes>
    </BrowserRouter>
  );
}
