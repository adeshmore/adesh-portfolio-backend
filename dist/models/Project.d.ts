interface IProject {
    title: string;
    description: string;
    tech: string[];
    liveUrl?: string;
    repoUrl?: string;
    image?: string;
}
declare const _default: import("mongoose").Model<IProject, {}, {}, {}, import("mongoose").Document<unknown, {}, IProject, {}, {}> & IProject & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=Project.d.ts.map