import { MotionConfig } from "framer-motion";
import { Route, Switch } from "wouter";
import { LanguageProvider } from "@i18n/LanguageProvider";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Switch>
          <Route path="/" component={Home} />
          <Route component={NotFound} />
        </Switch>
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
