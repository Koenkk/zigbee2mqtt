import Extension from "./extension";
export default class Groups extends Extension {
    #private;
    start(): Promise<void>;
    private reconcileGroup;
    private reconcileAndPublishGroup;
    private reconcileAllGroups;
    onStateChange(data: eventdata.StateChange): Promise<void>;
    private shouldPublishPayloadForGroup;
    private areAllMembersOffOrClosed;
    private parseMQTTMessage;
    private onMQTTMessage;
    private publishResponse;
}
//# sourceMappingURL=groups.d.ts.map