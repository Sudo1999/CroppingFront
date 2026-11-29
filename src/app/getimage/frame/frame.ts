import { Rectangle } from "../../cropserver/rectangle/rectangle";

/* ng g class frame */
export class Frame extends Rectangle {
/* Si _upX, _upY, _width, _height existent déjà dans Rectangle, Frame en hérite automatiquement, pas besoin de les réécrire, sauf si Frame doit les manipuler ou les surcharger. */

  id!: number;
  path!: string;
  fullname!: string;
  protected override _upX: number = 0;
  protected override _upY: number = 0;
  protected override _width: number = 10;
  protected override _height: number = 10;
}
