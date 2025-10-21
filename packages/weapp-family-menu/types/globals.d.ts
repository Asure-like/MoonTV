declare function App(options: any): void;
declare function Page(options: any): void;
declare function Component(options: any): void;

declare const wx: any;

declare namespace WechatMiniprogram {
  interface CustomEvent<T = any> {
    detail?: T;
  }
  interface TouchEvent<T = any> {
    detail?: T;
  }
}
