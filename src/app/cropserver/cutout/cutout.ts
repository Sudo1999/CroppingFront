//import { Frame } from "../../getimage/frame/frame";
import { Rectangle } from "../rectangle/rectangle";

/*  ng g class cutout */
export class Cutout extends Rectangle {
  // Inutiles de redéclarer les variables _upX _upY _width _height si elles sont déjà 'protected' dans la classe parent Rectangle

  //origin!: Frame;   // Voir plus tard si je l'utilise encore

  constructor( upX: number = 0, upY: number = 0, width: number = 0, height: number = 0 ) {
    super();
    this.upX = upX;
    this.upY = upY;
    this.width = width;
    this.height = height;
  }

  public toJSON() {
    return {
      upX: this.upX,
      upY: this.upY,
      width: this.width,
      height: this.height
    };
  }

  private clamp(upleft: number): number {
    if (isNaN(upleft) || upleft == null || upleft < 0) return 0;
    if (upleft > 100) return 100;
    return upleft;
  }

  private clampsize(upleft: number, size: number): number {
    if (isNaN(size) || size == null || size < 0) return 0;
    if (upleft + size > 100) return 100 - upleft;
    return size;
  }

  public override get upX(): number {
      return this._upX;
  }
  public override set upX(value: number) {
    this._upX = this.clamp(value);
  }

  public override get upY(): number {
      return this._upY;
  }
  public override set upY(value: number) {
    this._upY = this.clamp(value);
  }

  public override get width(): number {
      return this._width;
  }
  public override set width(value: number) {
    this._width = this.clampsize(this.upX, value);
  }

  public override get height(): number {
      return this._height;
  }
  public override set height(value: number) {
    this._height = this.clampsize(this.upY, value);
  }
}
