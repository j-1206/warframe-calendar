import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Loading from "./components/Loading.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContentDetailPage from "./pages/ContentDetailPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import initialContents from "./data/contents.js";
import { getContents, saveLocalContents } from "./lib/contents.js";

function getHashPath() {
  const raw = window.location.hash.replace(/^#/, "");
  return raw || "/";
}

export default function App() {
  const [path, setPath] = useState(getHashPath);
  const [contentList, setContentList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchContents() {
      try {
        const data = await getContents();
        if (!cancelled) setContentList(data);
      } catch {
        if (!cancelled) setContentList(initialContents);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchContents();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setPath(getHashPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    saveLocalContents(contentList);
  }, [contentList, isLoading]);

  function handleToggleDone(id) {
    setContentList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isDone: !item.isDone } : item
      )
    );
  }

  function handleChangePriority(id, priority) {
    setContentList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, priority } : item))
    );
  }

  function handleAddContent(newItem) {
    setContentList((prev) => [newItem, ...prev]);
  }

  function handleDeleteContent(id) {
    setContentList((prev) => prev.filter((item) => item.id !== id));
  }

  function handleResetContents() {
    setContentList(initialContents);
  }

  const detailMatch = path.match(/^\/contents\/([^/]+)$/);

  let page;
  if (path === "/") {
    page = (
      <HomePage
        contents={contentList}
        onToggleDone={handleToggleDone}
        onChangePriority={handleChangePriority}
        onAddContent={handleAddContent}
        onDeleteContent={handleDeleteContent}
        onResetContents={handleResetContents}
      />
    );
  } else if (path === "/about") {
    page = <AboutPage />;
  } else if (detailMatch) {
    page = (
      <ContentDetailPage
        id={detailMatch[1]}
        contents={contentList}
        onToggleDone={handleToggleDone}
        onChangePriority={handleChangePriority}
      />
    );
  } else {
    page = <NotFoundPage />;
  }

  return (
    <>
      <Header currentPath={path} />
      {isLoading ? <Loading /> : page}
    </>
  );
}