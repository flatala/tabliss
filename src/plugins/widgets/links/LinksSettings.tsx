import React, { FC, useId, useRef, useState } from "react";

import { useSavedReducer } from "../../../hooks";
import Input from "./Input";
import {
  addLink,
  addLinks,
  removeLink,
  reorderLink,
  updateLink,
} from "./actions";
import { reducer } from "./reducer";
import {
  Link,
  Props,
  defaultData,
  defaultGlassTransparency,
  defaultMaxWidth,
} from "./types";
import "./LinksSettings.sass";

const LinksSettings: FC<Props> = ({ data = defaultData, setData }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [urls, setUrls] = useState("");
  const [message, setMessage] = useState("");
  const saveLinks = (links: Link[]) => setData({ ...data, links });
  const dispatch = useSavedReducer(reducer, data.links, saveLinks);

  const importLinks = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const links: Link[] = [];

    for (const [index, raw] of urls.split(/\r?\n/).entries()) {
      const value = raw.trim();
      if (!value) continue;

      try {
        const url = new URL(value.includes("://") ? value : `https://${value}`);
        if (!["http:", "https:"].includes(url.protocol) || /\s/.test(value)) {
          throw new Error("Invalid website address");
        }
        links.push({
          url: url.href,
          name: url.hostname.replace(/^www\./, ""),
          icon: "_favicon",
        });
      } catch {
        setMessage(`Enter a website address on line ${index + 1}.`);
        return;
      }
    }

    if (!links.length) return;
    dispatch(addLinks(links));
    setUrls("");
    setMessage(
      `Added ${links.length} ${links.length === 1 ? "link" : "links"}.`,
    );
  };

  const layout = data.layout ?? (data.columns > 1 ? "horizontal" : "vertical");

  return (
    <div className="LinksSettings">
      <label>
        Layout
        <select
          value={layout}
          onChange={(event) =>
            setData({
              ...data,
              layout: event.target.value as "horizontal" | "vertical",
            })
          }
        >
          <option value="horizontal">Horizontal</option>
          <option value="vertical">Vertical</option>
        </select>
      </label>

      {layout === "horizontal" && (
        <label>
          Max width · {data.maxWidth ?? defaultMaxWidth}%
          <br />
          <input
            type="range"
            min={30}
            max={100}
            step={5}
            value={data.maxWidth ?? defaultMaxWidth}
            onChange={(event) =>
              setData({ ...data, maxWidth: event.target.valueAsNumber })
            }
          />
        </label>
      )}

      <label>
        Glass transparency ·{" "}
        {data.glassTransparency ?? defaultGlassTransparency}%
        <br />
        <input
          type="range"
          min={0}
          max={80}
          step={5}
          value={data.glassTransparency ?? defaultGlassTransparency}
          onChange={(event) =>
            setData({ ...data, glassTransparency: event.target.valueAsNumber })
          }
        />
      </label>

      <label>
        <input
          type="checkbox"
          checked={data.visible}
          onChange={() => setData({ ...data, visible: !data.visible })}
        />
        Links are always visible
      </label>

      <label>
        <input
          type="checkbox"
          checked={data.linkOpenStyle}
          onChange={() =>
            setData({ ...data, linkOpenStyle: !data.linkOpenStyle })
          }
        />
        Links open in a new tab
      </label>

      <button
        type="button"
        className="button button--primary"
        onClick={() => dialog.current?.showModal()}
      >
        Manage links
      </button>

      <dialog
        ref={dialog}
        className="LinksEditor"
        aria-labelledby={titleId}
        onKeyDown={(event) => event.stopPropagation()}
      >
        <header className="LinksEditor-header">
          <h2 id={titleId}>Manage links</h2>
          <button
            type="button"
            className="button button--secondary"
            onClick={() => dialog.current?.close()}
          >
            Done
          </button>
        </header>

        <form className="LinksEditor-import" onSubmit={importLinks}>
          <label>
            Paste one website address per line
            <textarea
              rows={3}
              value={urls}
              onChange={(event) => {
                setUrls(event.target.value);
                setMessage("");
              }}
            />
          </label>
          <button
            type="submit"
            className="button button--primary"
            disabled={!urls.trim()}
          >
            Add with website logos
          </button>
          {message && <p role="status">{message}</p>}
        </form>

        <div className="LinksEditor-list">
          {data.links.map((link, index) => (
            <Input
              {...link}
              key={index}
              number={index + 1}
              onChange={(values) =>
                dispatch(updateLink(index, { ...link, ...values }))
              }
              onMoveUp={
                index > 0
                  ? () => dispatch(reorderLink(index, index - 1))
                  : undefined
              }
              onMoveDown={
                index < data.links.length - 1
                  ? () => dispatch(reorderLink(index, index + 1))
                  : undefined
              }
              onRemove={() => dispatch(removeLink(index))}
            />
          ))}
        </div>

        <button
          type="button"
          className="button button--secondary"
          onClick={() => dispatch(addLink())}
        >
          Add blank link
        </button>
      </dialog>
    </div>
  );
};

export default LinksSettings;
