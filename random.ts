import * as pulumi from "@pulumi/pulumi";
import * as random from "@pulumi/random";

export interface RandomNameArgs {
  length?: number;       // optional; defaults below
  special?: boolean;
}

export class Random extends pulumi.ComponentResource {
  /** The generated name */
  public readonly name: pulumi.Output<string>;

  constructor(name: string, args: RandomNameArgs = {}, opts?: pulumi.ComponentResourceOptions) {
    super("random-component:index:Random", name, {}, opts);

    const length = args.length ?? 8;
    const special = args.special ?? false;

    const rand = new random.String(`${name}-rs`, {
      length,
      special,
      upper: false,
    }, { parent: this });

    this.name = rand.result;

    // Register outputs so consumers can use this.name
    this.registerOutputs({ name: this.name });
  }
}
