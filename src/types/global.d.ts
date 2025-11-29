type NumberLike = number | `${number}` | bigint;

type EnumValue<E> = E extends { [x: string]: infer value } ? value : never;

interface ImportMetaEnv {
  SOJU_APP_API_BASEURL: string;
  SOJU_APP_TAG: string;
}
