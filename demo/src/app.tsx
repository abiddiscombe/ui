import { Button } from "@ui/elements/core/button";
import { Icon } from "@ui/elements/core/icon";
import { Surface } from "@ui/elements/core/surface";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Route, Routes, useParams } from "react-router-dom";
import type { DemoComponent } from "./demos/types";

type DemoModule = { default: DemoComponent };

type Demo = {
  name: string;
  componentName: string;
  suffix: string;
  Component: DemoComponent;
};

const preferredSuffixOrder = ["sm", "md", "lg"];

const demoModules = import.meta.glob<DemoModule>("./demos/*.tsx", { eager: true });

const demos = Object.entries(demoModules)
  .map(([path, module]): Demo => {
    const name =
      path
        .split("/")
        .pop()
        ?.replace(/\.[^.]+$/, "") ?? "";
    const [componentName, ...suffix] = name.split("--");
    return { name, componentName, suffix: suffix.join("--"), Component: module.default };
  })
  .sort((a, b) => {
    const componentOrder = a.componentName.localeCompare(b.componentName);
    if (componentOrder) return componentOrder;

    const aOrder = preferredSuffixOrder.indexOf(a.suffix);
    const bOrder = preferredSuffixOrder.indexOf(b.suffix);
    if (aOrder !== -1 || bOrder !== -1) {
      return (
        (aOrder === -1 ? preferredSuffixOrder.length : aOrder) -
        (bOrder === -1 ? preferredSuffixOrder.length : bOrder)
      );
    }
    return a.suffix.localeCompare(b.suffix);
  });

const demoGroups = demos.reduce<{ componentName: string; demos: Demo[] }[]>((groups, demo) => {
  const group = groups.find(({ componentName }) => componentName === demo.componentName);
  if (group) {
    group.demos.push(demo);
  } else {
    groups.push({ componentName: demo.componentName, demos: [demo] });
  }
  return groups;
}, []);

function DemoPage() {
  const { demoName } = useParams();
  const demo = demos.find(({ name }) => name === demoName);

  if (!demo) {
    return <Navigate to={`/elements/${demos[0]?.name ?? ""}`} replace />;
  }

  const { Component } = demo;

  return (
    <main className={`grid min-h-0 min-w-0 flex-1 place-items-center p-8 ${Component.onSurface ? "bg-ui-surface" : "bg-ui-background"}`}>
      <Component />
    </main>
  );
}

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  return (
    <div className="bg-ui-background text-ui-foreground flex min-h-dvh min-w-0 flex-col sm:flex-row">
      <Surface
        asChild
        className="flex h-48 w-full shrink-0 flex-col overflow-auto p-3 font-mono sm:sticky sm:top-0 sm:h-dvh sm:w-56"
      >
        <aside>
          <div className="mb-3 flex shrink-0 items-center justify-between px-2">
            <Link className="text-ui-foreground-title text-lg font-semibold no-underline" to="/">
              <span className="text-ui-foreground-muted">@</span>ui
            </Link>
            <Button
              type="button"
              variant="ghost"
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              aria-pressed={isDark}
              onClick={() => setIsDark((current) => !current)}
            >
              <Icon>{isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}</Icon>
            </Button>
          </div>
          <nav aria-label="Component demos" className="flex gap-1 sm:grid">
            {demoGroups.map(({ componentName, demos: componentDemos }) => {
              const subDemos = componentDemos.filter(({ suffix }) => suffix);
              const parentDemo = componentDemos.find(({ suffix }) => !suffix);

              return (
                <div key={componentName} className="grid shrink-0 gap-0.5">
                  {parentDemo ? (
                    <Button asChild width="full" variant="ghost">
                      <NavLink to={`/elements/${parentDemo.name}`}>{componentName}</NavLink>
                    </Button>
                  ) : (
                    <span className="text-ui-foreground-muted px-2.5 py-1.5 text-sm">
                      {componentName}
                    </span>
                  )}
                  {subDemos.map(({ name, suffix }) => (
                    <div key={name} className="ml-3">
                      <Button
                        asChild
                        width="full"
                        variant="ghost"
                        className="text-ui-foreground-muted aria-[current]:text-ui-foreground"
                      >
                        <NavLink to={`/elements/${name}`}>{suffix}</NavLink>
                      </Button>
                    </div>
                  ))}
                </div>
              );
            })}
          </nav>
        </aside>
      </Surface>
      <section className="flex min-h-[calc(100dvh-12rem)] min-w-0 flex-1 sm:min-h-dvh">
        <Routes>
          <Route path="/" element={<Navigate to={`/elements/${demos[0]?.name ?? ""}`} replace />} />
          <Route path="/elements/:demoName" element={<DemoPage />} />
          <Route path="*" element={<Navigate to={`/elements/${demos[0]?.name ?? ""}`} replace />} />
        </Routes>
      </section>
    </div>
  );
}

export default App;
