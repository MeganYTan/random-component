import * as pulumi from "@pulumi/pulumi";
export declare class Uuid extends pulumi.CustomResource {
    /**
     * Get an existing Uuid resource's state with the given name, ID, and optional extra
     * properties used to qualify the lookup.
     *
     * @param name The _unique_ name of the resulting resource.
     * @param id The _unique_ provider ID of the resource to lookup.
     * @param state Any extra arguments used during the lookup.
     * @param opts Optional settings to control the behavior of the CustomResource.
     */
    static get(name: string, id: pulumi.Input<pulumi.ID>, state?: UuidState, opts?: pulumi.CustomResourceOptions): Uuid;
    /**
     * Returns true if the given object is an instance of Uuid.  This is designed to work even
     * when multiple copies of the Pulumi SDK have been loaded into the same process.
     */
    static isInstance(obj: any): obj is Uuid;
    /**
     * Arbitrary map of values that, when changed, will trigger recreation of resource. See the main provider documentation for
     * more information.
     */
    readonly keepers: pulumi.Output<{
        [key: string]: string;
    } | undefined>;
    /**
     * The generated uuid presented in string format.
     */
    readonly result: pulumi.Output<string>;
    /**
     * Create a Uuid resource with the given unique name, arguments, and options.
     *
     * @param name The _unique_ name of the resource.
     * @param args The arguments to use to populate this resource's properties.
     * @param opts A bag of options that control this resource's behavior.
     */
    constructor(name: string, args?: UuidArgs, opts?: pulumi.CustomResourceOptions);
}
/**
 * Input properties used for looking up and filtering Uuid resources.
 */
export interface UuidState {
    /**
     * Arbitrary map of values that, when changed, will trigger recreation of resource. See the main provider documentation for
     * more information.
     */
    keepers?: pulumi.Input<{
        [key: string]: pulumi.Input<string>;
    }>;
    /**
     * The generated uuid presented in string format.
     */
    result?: pulumi.Input<string>;
}
/**
 * The set of arguments for constructing a Uuid resource.
 */
export interface UuidArgs {
    /**
     * Arbitrary map of values that, when changed, will trigger recreation of resource. See the main provider documentation for
     * more information.
     */
    keepers?: pulumi.Input<{
        [key: string]: pulumi.Input<string>;
    }>;
}
