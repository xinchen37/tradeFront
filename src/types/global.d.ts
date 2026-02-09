type NumberLike = number | `${number}` | bigint;

type EnumValue<E> = E extends { [x: string]: infer value } ? value : never;

interface ImportMetaEnv {
  SOJU_APP_API_BASEURL: string;
  /**
   * @description 项目名
   */
  SOJU_APP_NAME: string;
  /**
   * @description 环境 TAG
   */
  SOJU_APP_TAG: string;
  /**
   * @description 默认交易对
   */
  SOJU_APP_API_DEFAULT_TRADE_PAIR: string;
}

interface ServerError {
  code: number;
  msg: string;
  message: string;
}
