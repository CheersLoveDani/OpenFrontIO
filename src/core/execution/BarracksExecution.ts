import { Execution, Game, Player, Unit, UnitType } from "../game/Game";
import { TileRef } from "../game/GameMap";

export class BarracksExecution implements Execution {
  private mg: Game;
  private barracks: Unit | null = null;
  private active: boolean = true;

  constructor(
    private player: Player,
    private tile: TileRef,
  ) {}

  init(mg: Game, ticks: number): void {
    this.mg = mg;
  }

  tick(ticks: number): void {
    if (this.barracks === null) {
      const spawnTile = this.player.canBuild(UnitType.Barracks, this.tile);
      if (spawnTile === false) {
        console.warn("cannot build barracks");
        this.active = false;
        return;
      }
      this.barracks = this.player.buildUnit(UnitType.Barracks, spawnTile, {});
    }
    if (!this.barracks.isActive()) {
      this.active = false;
      return;
    }

    if (this.player !== this.barracks.owner()) {
      this.player = this.barracks.owner();
    }
  }

  isActive(): boolean {
    return this.active;
  }

  activeDuringSpawnPhase(): boolean {
    return false;
  }
}
