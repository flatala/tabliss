import React, { FC, useRef } from "react";
import { defineMessages, useIntl } from "react-intl";

import { engines } from "./engines";
import { Props, defaultData } from "./types";
import { buildUrl, getSearchUrl } from "./utils";
import "./Search.sass";

const messages = defineMessages({
  enginePlaceholder: {
    id: "plugins.search.searchEnginePrompt",
    defaultMessage: "Search {engine}",
    description: "Search box placeholder naming the configured search engine",
  },
  placeholder: {
    id: "plugins.search.placeholder",
    description: "Placeholder text to show in the search box before typing",
    defaultMessage: "Type to search",
  },
});

const Search: FC<Props> = ({ data = defaultData }) => {
  const searchInput = useRef<HTMLInputElement>(null);

  const intl = useIntl();
  const engine = engines.find(({ key }) => key === data.searchEngine);
  const placeholder = engine
    ? intl.formatMessage(messages.enginePlaceholder, { engine: engine.name })
    : intl.formatMessage(messages.placeholder);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!searchInput.current) return;

    const searchUrl = getSearchUrl(data.searchEngine);
    document.location.assign(buildUrl(searchInput.current.value, searchUrl));
  };

  return (
    <form className="Search" onSubmit={handleSubmit}>
      <input
        autoFocus
        defaultValue=""
        placeholder={placeholder}
        aria-label={placeholder}
        ref={searchInput}
        tabIndex={1}
        type="text"
      />
    </form>
  );
};

export default Search;
