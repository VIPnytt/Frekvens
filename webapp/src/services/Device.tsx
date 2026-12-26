import { createSignal } from "solid-js";

import { Toast } from "../components/Toast";
import { VERSION } from "../config/version";
import { DisplayPowerSet } from "./Display";

export const name = "Device";

const [getVersion, setVersion] = createSignal<string>(VERSION);

export const DeviceVersion = getVersion;

export const receiver = (json: { event?: string; version?: string }) => {
    json?.event !== undefined && event(json.event);
    json?.version !== undefined && setVersion(json.version);
};

const { toast } = Toast();

const event = (action: string) => {
    switch (action) {
        case "reboot":
            DisplayPowerSet(false);
            toast("Rebooting", 10e3);
            break;
    }
};
