"use client";

import { useState } from "react";

import { EnchantOfferCard } from "@/components/enchant-offer-card";
import {
  formatEnchantment,
  getEnchantingOffers,
  getItemById,
  getTableEnchantmentsForItem,
  normalizeSeed,
  parseSeedInput,
} from "@/lib/enchanting/calc";
import { ITEM_OPTIONS } from "@/lib/enchanting/catalog";

const DEFAULT_ITEM_ID = "diamond_pickaxe";
const DEFAULT_SEED = "0x5EEDBEEF";
const SAMPLE_SEEDS = ["0x5EEDBEEF", "123456789", "-2147483648"];

export function EnchantSeedApp() {
  const [seedText, setSeedText] = useState(DEFAULT_SEED);
  const [bookshelves, setBookshelves] = useState(15);
  const [selectedItemId, setSelectedItemId] = useState(DEFAULT_ITEM_ID);

  const parsedSeed = parseSeedInput(seedText);
  const item = getItemById(selectedItemId);
  const offers =
    parsedSeed === null ? [] : getEnchantingOffers(parsedSeed, bookshelves, item.id);
  const availableEnchantments = getTableEnchantmentsForItem(item.id);
  const normalizedSeed = parsedSeed === null ? null : normalizeSeed(parsedSeed);

  const groupedItems = ITEM_OPTIONS.reduce<Record<string, typeof ITEM_OPTIONS>>(
    (groups, option) => {
      const existing = groups[option.groupLabel] ?? [];
      existing.push(option);
      groups[option.groupLabel] = existing;
      return groups;
    },
    {},
  );

  return (
    <section className="lab-grid" aria-label="Enchant seed viewer">
      <div className="panel">
        <div className="panel__header">
          <div>
            <p className="eyebrow">Input</p>
            <h2>条件を入れる</h2>
          </div>
          <p className="panel__summary">
            XP seed、本棚数、対象アイテムから、エンチャントテーブルの 3 スロットを再現します。
          </p>
        </div>

        <div className="field-stack">
          <label className="field">
            <span>エンチャントシード</span>
            <input
              className="text-input"
              type="text"
              value={seedText}
              onChange={(event) => setSeedText(event.target.value)}
              placeholder="例: 0x5EEDBEEF / 123456789"
            />
          </label>

          <div className="seed-chips" aria-label="サンプルシード">
            {SAMPLE_SEEDS.map((sample) => (
              <button
                key={sample}
                type="button"
                className="chip-button"
                onClick={() => setSeedText(sample)}
              >
                {sample}
              </button>
            ))}
          </div>

          <label className="field">
            <span>本棚数</span>
            <div className="bookshelf-control">
              <input
                className="range-input"
                type="range"
                min={0}
                max={15}
                value={bookshelves}
                onChange={(event) => setBookshelves(Number(event.target.value))}
              />
              <input
                className="number-input"
                type="number"
                min={0}
                max={15}
                value={bookshelves}
                onChange={(event) => {
                  const value = Number(event.target.value);
                  if (Number.isNaN(value)) {
                    return;
                  }
                  setBookshelves(Math.max(0, Math.min(15, value)));
                }}
              />
            </div>
          </label>

          <label className="field">
            <span>対象アイテム</span>
            <select
              className="select-input"
              value={selectedItemId}
              onChange={(event) => setSelectedItemId(event.target.value)}
            >
              {Object.entries(groupedItems).map(([groupLabel, items]) => (
                <optgroup key={groupLabel} label={groupLabel}>
                  {items.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        </div>

        {parsedSeed === null ? (
          <p className="error-text">
            シードは 10 進数か 16 進数で入力してください。32bit 整数として扱います。
          </p>
        ) : (
          <div className="summary-grid">
            <div className="summary-card">
              <p className="eyebrow">Seed</p>
              <strong>{normalizedSeed?.signed}</strong>
              <span>{normalizedSeed?.hex}</span>
            </div>
            <div className="summary-card">
              <p className="eyebrow">Item</p>
              <strong>{item.label}</strong>
              <span>Enchantability {item.enchantability}</span>
            </div>
            <div className="summary-card">
              <p className="eyebrow">Shelves</p>
              <strong>{bookshelves}</strong>
              <span>最大 15</span>
            </div>
          </div>
        )}
      </div>

      <div className="panel">
        <div className="panel__header">
          <div>
            <p className="eyebrow">Offers</p>
            <h2>3 スロットの結果</h2>
          </div>
          <p className="panel__summary">
            表示レベルは入場条件、実際の消費は 1 / 2 / 3 レベルです。
          </p>
        </div>

        {parsedSeed === null ? (
          <p className="subtle-text">入力が有効になるとここに結果を表示します。</p>
        ) : (
          <div className="offer-grid">
            {offers.map((offer) => (
              <EnchantOfferCard key={`${selectedItemId}-${offer.slotIndex}`} offer={offer} />
            ))}
          </div>
        )}
      </div>

      <div className="panel">
        <div className="panel__header">
          <div>
            <p className="eyebrow">Available</p>
            <h2>このアイテムでテーブル対象になるエンチャント</h2>
          </div>
          <p className="panel__summary">
            村人、本、金床限定の treasure / curse 系は含めていません。
          </p>
        </div>

        <div className="tag-list">
          {availableEnchantments.map((enchantment) => (
            <span key={enchantment.id} className="tag-chip">
              {formatEnchantment({ ...enchantment, level: enchantment.maxLevel })}
            </span>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="panel__header">
          <div>
            <p className="eyebrow">Scope</p>
            <h2>前提</h2>
          </div>
        </div>

        <ul className="note-list">
          <li>Java Edition 1.21.5 系のエンチャントテーブル挙動を基準にしています。</li>
          <li>入力する seed はワールド seed ではなく、プレイヤーの enchantment seed です。</li>
          <li>本はテーブル対象の非 treasure エンチャント全体から抽選し、複数候補なら 1 つ間引かれます。</li>
          <li>同じ seed でも素材ごとの enchantability が違うと結果が変わります。</li>
        </ul>
      </div>
    </section>
  );
}
