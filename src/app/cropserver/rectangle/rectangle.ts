/* ng g class rectangle */

export class Rectangle {

  protected _upX!: number;
  protected _upY!: number;
  protected _width!: number;
  protected _height!: number;

  public get upX(): number {
      return this._upX;
  }
  public set upX(value: number) {
    this._upX = value;
  }

  public get upY(): number {
      return this._upY;
  }
  public set upY(value: number) {
    this._upY = value;
  }

  public get width(): number {
      return this._width;
  }
  public set width(value: number) {
    this._width = value;
  }

  public get height(): number {
      return this._height;
  }
  public set height(value: number) {
    this._height = value;
  }
}
