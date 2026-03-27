import type { EnchantmentOffer } from "@/lib/enchanting/calc";
import { formatEnchantment, formatSlotName } from "@/lib/enchanting/calc";

type EnchantOfferCardProps = {
  offer: EnchantmentOffer;
};

export function EnchantOfferCard({ offer }: EnchantOfferCardProps) {
  return (
    <article className="offer-card">
      <div className="offer-card__header">
        <div>
          <p className="eyebrow">Slot {offer.slotIndex + 1}</p>
          <h3>{formatSlotName(offer.slotIndex)}</h3>
        </div>
        <div className="offer-costs">
          <span>{offer.requiredLevel} レベル表示</span>
          <span>{offer.lapisCost} ラピス</span>
          <span>{offer.levelCost} レベル消費</span>
        </div>
      </div>

      {offer.enchantments.length === 0 ? (
        <p className="subtle-text">
          このスロットでは有効な候補がありません。
        </p>
      ) : (
        <>
          <div className="clue-box">
            <p className="eyebrow">ゲーム内ヒント</p>
            <p className="clue-box__value">
              {offer.clue ? formatEnchantment(offer.clue) : "なし"}
            </p>
          </div>

          <div>
            <p className="eyebrow">実際に付くエンチャント</p>
            <ul className="enchant-list">
              {offer.enchantments.map((enchantment) => (
                <li key={`${offer.slotIndex}-${enchantment.id}`}>
                  {formatEnchantment(enchantment)}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </article>
  );
}
