import { cm } from "../tx-ui.utils";
import { TxFormCaptionContext } from "./TxForm.context";
import type { TxFormFlexProps } from "./TxForm.types";

/**
 * 한 줄에 여럿을 나란히 놓는 자리. **자식이 남는 폭을 똑같이 나눠 갖는다.**
 *
 * 그게 `TxFlex` 와 다른 점이다 — 그쪽은 내용만큼만 차지한다. 여기서는 필드 둘을
 * 반씩, 버튼 둘을 반씩 놓는 것이 기본이라 자식마다 `flex-1` 을 적지 않아도 된다.
 *
 * @example
 * ```tsx
 * <TxForm.Flex>
 *   <TxForm.Input caption="시" />
 *   <TxForm.Input caption="분" />
 * </TxForm.Flex>
 * ```
 *
 * 폭을 나누고 싶지 않은 자식은 `className` 으로 되돌린다 — `<TxButton className="flex-none" />`.
 *
 * **필드 옆에 버튼을 두는 줄은 이걸로 감싼다.** 버튼 아래 끝이 컨트롤 아래 끝에 맞는다.
 * `<div style={{ display: "flex" }}>` 나 `TxFlex` 로 놓으면 필드가 비워 둔 메시지 자리만큼 버튼이 내려간다.
 *
 * ```tsx
 * <TxForm.Flex>
 *   <TxForm.Dropdown caption="권역" data={REGIONS} value={region} onChangeText={setRegion} />
 *   <TxButton className="flex-none" variant="secondary" label="다시 집계" />
 * </TxForm.Flex>
 * ```
 *
 * `<form>` 밖의 줄은 메시지 자리를 미리 잡지 않는다. `TxForm` 안의 줄은 다른 필드처럼 잡는다.
 *
 * `captionPlacement="border"` 를 주면 **이 줄의 필드 캡션이 테두리에 얹힌다** — 툴바용이다.
 */
export const TxFormFlex = ({ captionPlacement, className, children, ...props }: TxFormFlexProps) => (
  <div {...props} className={cm("tx-form-flex", className)} data-tag="TxForm.Flex">
    {/* 준 곳만 공급한다. 안 주면 바깥 폼의 값이 그대로 흘러든다 */}
    {captionPlacement ? <TxFormCaptionContext.Provider value={captionPlacement}>{children}</TxFormCaptionContext.Provider> : children}
  </div>
);
