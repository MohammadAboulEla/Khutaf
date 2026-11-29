export namespace config {
	
	export class BingSettings {
	    sourceLang: string;
	    targetLang: string;
	
	    static createFrom(source: any = {}) {
	        return new BingSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.sourceLang = source["sourceLang"];
	        this.targetLang = source["targetLang"];
	    }
	}
	export class UpdateSettings {
	    autoCheck: boolean;
	    includePrerelease: boolean;
	    skippedVersion?: string;
	    lastCheckedAt?: string;
	    etag?: string;
	
	    static createFrom(source: any = {}) {
	        return new UpdateSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.autoCheck = source["autoCheck"];
	        this.includePrerelease = source["includePrerelease"];
	        this.skippedVersion = source["skippedVersion"];
	        this.lastCheckedAt = source["lastCheckedAt"];
	        this.etag = source["etag"];
	    }
	}
	export class HotkeySettings {
	    enabled: boolean;
	    minimizeToTray: boolean;
	    cycleMode: string;
	    togglePause: string;
	    retranslate: string;
	    fontScaleUp: string;
	    fontScaleDown: string;
	    toggleHooksMenu: string;
	    popupW?: number;
	    popupH?: number;
	    popupX?: number;
	    popupY?: number;
	    popupHasPos?: boolean;
	
	    static createFrom(source: any = {}) {
	        return new HotkeySettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.enabled = source["enabled"];
	        this.minimizeToTray = source["minimizeToTray"];
	        this.cycleMode = source["cycleMode"];
	        this.togglePause = source["togglePause"];
	        this.retranslate = source["retranslate"];
	        this.fontScaleUp = source["fontScaleUp"];
	        this.fontScaleDown = source["fontScaleDown"];
	        this.toggleHooksMenu = source["toggleHooksMenu"];
	        this.popupW = source["popupW"];
	        this.popupH = source["popupH"];
	        this.popupX = source["popupX"];
	        this.popupY = source["popupY"];
	        this.popupHasPos = source["popupHasPos"];
	    }
	}
	export class UISettings {
	    language: string;
	    mode: string;
	    onboarded: boolean;
	
	    static createFrom(source: any = {}) {
	        return new UISettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.language = source["language"];
	        this.mode = source["mode"];
	        this.onboarded = source["onboarded"];
	    }
	}
	export class GlossaryEntry {
	    enabled: boolean;
	    source: string;
	    target: string;
	    caseSensitive?: boolean;
	
	    static createFrom(source: any = {}) {
	        return new GlossaryEntry(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.enabled = source["enabled"];
	        this.source = source["source"];
	        this.target = source["target"];
	        this.caseSensitive = source["caseSensitive"];
	    }
	}
	export class Rule {
	    enabled: boolean;
	    regex: boolean;
	    pattern: string;
	    replace: string;
	
	    static createFrom(source: any = {}) {
	        return new Rule(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.enabled = source["enabled"];
	        this.regex = source["regex"];
	        this.pattern = source["pattern"];
	        this.replace = source["replace"];
	    }
	}
	export class PipelineSettings {
	    preRules: Rule[];
	    postRules: Rule[];
	    glossary?: GlossaryEntry[];
	
	    static createFrom(source: any = {}) {
	        return new PipelineSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.preRules = this.convertValues(source["preRules"], Rule);
	        this.postRules = this.convertValues(source["postRules"], Rule);
	        this.glossary = this.convertValues(source["glossary"], GlossaryEntry);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class LlamaCppSettings {
	    binaryPath: string;
	    modelPath: string;
	    port: number;
	    gpuLayers: number;
	    ctxSize: number;
	    autoStart: boolean;
	    extraArgs: string;
	
	    static createFrom(source: any = {}) {
	        return new LlamaCppSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.binaryPath = source["binaryPath"];
	        this.modelPath = source["modelPath"];
	        this.port = source["port"];
	        this.gpuLayers = source["gpuLayers"];
	        this.ctxSize = source["ctxSize"];
	        this.autoStart = source["autoStart"];
	        this.extraArgs = source["extraArgs"];
	    }
	}
	export class OfflineLLMSettings {
	    baseUrl: string;
	    model: string;
	    template: string;
	    sourceLang: string;
	    targetLang: string;
	    temperature: number;
	
	    static createFrom(source: any = {}) {
	        return new OfflineLLMSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.baseUrl = source["baseUrl"];
	        this.model = source["model"];
	        this.template = source["template"];
	        this.sourceLang = source["sourceLang"];
	        this.targetLang = source["targetLang"];
	        this.temperature = source["temperature"];
	    }
	}
	export class LLMSettings {
	    baseUrl: string;
	    apiKey: string;
	    model: string;
	    systemPrompt: string;
	    temperature: number;
	    sourceLang: string;
	    targetLang: string;
	
	    static createFrom(source: any = {}) {
	        return new LLMSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.baseUrl = source["baseUrl"];
	        this.apiKey = source["apiKey"];
	        this.model = source["model"];
	        this.systemPrompt = source["systemPrompt"];
	        this.temperature = source["temperature"];
	        this.sourceLang = source["sourceLang"];
	        this.targetLang = source["targetLang"];
	    }
	}
	export class TraditionalSettings {
	    sourceLang: string;
	    targetLang: string;
	
	    static createFrom(source: any = {}) {
	        return new TraditionalSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.sourceLang = source["sourceLang"];
	        this.targetLang = source["targetLang"];
	    }
	}
	export class TranslatorSettings {
	    active: string;
	    fallbackProvider?: string;
	    bing: BingSettings;
	    traditional: TraditionalSettings;
	    llm: LLMSettings;
	    offlineLlm: OfflineLLMSettings;
	    llamaCpp: LlamaCppSettings;
	
	    static createFrom(source: any = {}) {
	        return new TranslatorSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.active = source["active"];
	        this.fallbackProvider = source["fallbackProvider"];
	        this.bing = this.convertValues(source["bing"], BingSettings);
	        this.traditional = this.convertValues(source["traditional"], TraditionalSettings);
	        this.llm = this.convertValues(source["llm"], LLMSettings);
	        this.offlineLlm = this.convertValues(source["offlineLlm"], OfflineLLMSettings);
	        this.llamaCpp = this.convertValues(source["llamaCpp"], LlamaCppSettings);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class EmbedSettings {
	    timeoutMs: number;
	    displayMode: number;
	    clearText: boolean;
	    changeFont: boolean;
	    fontFamily: string;
	    useUnityBundle: boolean;
	    changeFontSize: boolean;
	    fontSizeRelative: number;
	    limitLineLength: boolean;
	    maxLineLength: number;
	    stripTypewriterTags: boolean;
	    nonBlocking: boolean;
	    pendingText: string;
	    verboseHooks: boolean;
	    rtlTypewriter: boolean;
	    textAlign: number;
	
	    static createFrom(source: any = {}) {
	        return new EmbedSettings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.timeoutMs = source["timeoutMs"];
	        this.displayMode = source["displayMode"];
	        this.clearText = source["clearText"];
	        this.changeFont = source["changeFont"];
	        this.fontFamily = source["fontFamily"];
	        this.useUnityBundle = source["useUnityBundle"];
	        this.changeFontSize = source["changeFontSize"];
	        this.fontSizeRelative = source["fontSizeRelative"];
	        this.limitLineLength = source["limitLineLength"];
	        this.maxLineLength = source["maxLineLength"];
	        this.stripTypewriterTags = source["stripTypewriterTags"];
	        this.nonBlocking = source["nonBlocking"];
	        this.pendingText = source["pendingText"];
	        this.verboseHooks = source["verboseHooks"];
	        this.rtlTypewriter = source["rtlTypewriter"];
	        this.textAlign = source["textAlign"];
	    }
	}
	export class Config {
	    embed: EmbedSettings;
	    translator: TranslatorSettings;
	    pipeline: PipelineSettings;
	    ui: UISettings;
	    hotkeys: HotkeySettings;
	    update: UpdateSettings;
	
	    static createFrom(source: any = {}) {
	        return new Config(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.embed = this.convertValues(source["embed"], EmbedSettings);
	        this.translator = this.convertValues(source["translator"], TranslatorSettings);
	        this.pipeline = this.convertValues(source["pipeline"], PipelineSettings);
	        this.ui = this.convertValues(source["ui"], UISettings);
	        this.hotkeys = this.convertValues(source["hotkeys"], HotkeySettings);
	        this.update = this.convertValues(source["update"], UpdateSettings);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class EmbedHook {
	    hookCode: string;
	    hookName: string;
	    ctx: number;
	    ctx2: number;
	    sample?: string;
	    path?: string;
	    label?: string;
	
	    static createFrom(source: any = {}) {
	        return new EmbedHook(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.hookCode = source["hookCode"];
	        this.hookName = source["hookName"];
	        this.ctx = source["ctx"];
	        this.ctx2 = source["ctx2"];
	        this.sample = source["sample"];
	        this.path = source["path"];
	        this.label = source["label"];
	    }
	}
	
	
	
	
	
	
	
	
	
	
	

}

export namespace hook {
	
	export class ProcessInfo {
	    pid: number;
	    name: string;
	    path: string;
	    title: string;
	    is64: boolean;
	    engine: string;
	    supported: boolean;
	
	    static createFrom(source: any = {}) {
	        return new ProcessInfo(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.pid = source["pid"];
	        this.name = source["name"];
	        this.path = source["path"];
	        this.title = source["title"];
	        this.is64 = source["is64"];
	        this.engine = source["engine"];
	        this.supported = source["supported"];
	    }
	}

}

export namespace main {
	
	export class ShapePreview {
	    logical: string;
	    shaped: string;
	    codes: string;
	
	    static createFrom(source: any = {}) {
	        return new ShapePreview(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.logical = source["logical"];
	        this.shaped = source["shaped"];
	        this.codes = source["codes"];
	    }
	}
	export class TranslateResult {
	    translated: string;
	    shaped: string;
	    cached: boolean;
	    elapsedMs: number;
	
	    static createFrom(source: any = {}) {
	        return new TranslateResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.translated = source["translated"];
	        this.shaped = source["shaped"];
	        this.cached = source["cached"];
	        this.elapsedMs = source["elapsedMs"];
	    }
	}

}

export namespace pipeline {
	
	export class CacheEntry {
	    gameUid: string;
	    provider: string;
	    sourceText: string;
	    translated: string;
	    manual: boolean;
	    updatedAt: number;
	
	    static createFrom(source: any = {}) {
	        return new CacheEntry(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.gameUid = source["gameUid"];
	        this.provider = source["provider"];
	        this.sourceText = source["sourceText"];
	        this.translated = source["translated"];
	        this.manual = source["manual"];
	        this.updatedAt = source["updatedAt"];
	    }
	}

}

export namespace session {
	
	export class BenchmarkSampleResult {
	    source: string;
	    translated: string;
	    shaped: string;
	    elapsedMs: number;
	    error?: string;
	    tagsPreserved: boolean;
	    placeholdersPreserved: boolean;
	    hasArabic: boolean;
	
	    static createFrom(source: any = {}) {
	        return new BenchmarkSampleResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.source = source["source"];
	        this.translated = source["translated"];
	        this.shaped = source["shaped"];
	        this.elapsedMs = source["elapsedMs"];
	        this.error = source["error"];
	        this.tagsPreserved = source["tagsPreserved"];
	        this.placeholdersPreserved = source["placeholdersPreserved"];
	        this.hasArabic = source["hasArabic"];
	    }
	}
	export class BenchmarkItem {
	    runId: string;
	    providerId: string;
	    label: string;
	    category: string;
	    status: string;
	    error?: string;
	    avgMs: number;
	    totalMs: number;
	    speedTier: string;
	    sampleOutput: string;
	    sampleShaped: string;
	    tagsPreserved: boolean;
	    placeholdersPreserved: boolean;
	    hasArabic: boolean;
	    qualityScore: number;
	    succeeded: number;
	    totalSamples: number;
	    samples: BenchmarkSampleResult[];
	
	    static createFrom(source: any = {}) {
	        return new BenchmarkItem(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.runId = source["runId"];
	        this.providerId = source["providerId"];
	        this.label = source["label"];
	        this.category = source["category"];
	        this.status = source["status"];
	        this.error = source["error"];
	        this.avgMs = source["avgMs"];
	        this.totalMs = source["totalMs"];
	        this.speedTier = source["speedTier"];
	        this.sampleOutput = source["sampleOutput"];
	        this.sampleShaped = source["sampleShaped"];
	        this.tagsPreserved = source["tagsPreserved"];
	        this.placeholdersPreserved = source["placeholdersPreserved"];
	        this.hasArabic = source["hasArabic"];
	        this.qualityScore = source["qualityScore"];
	        this.succeeded = source["succeeded"];
	        this.totalSamples = source["totalSamples"];
	        this.samples = this.convertValues(source["samples"], BenchmarkSampleResult);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class BenchmarkRequest {
	    runId: string;
	    mode: string;
	    text: string;
	    providers: string[];
	    includeTraditional: boolean;
	    includeLlm: boolean;
	    includeOfflineLlm: boolean;
	    timeoutMs: number;
	    config: config.TranslatorSettings;
	
	    static createFrom(source: any = {}) {
	        return new BenchmarkRequest(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.runId = source["runId"];
	        this.mode = source["mode"];
	        this.text = source["text"];
	        this.providers = source["providers"];
	        this.includeTraditional = source["includeTraditional"];
	        this.includeLlm = source["includeLlm"];
	        this.includeOfflineLlm = source["includeOfflineLlm"];
	        this.timeoutMs = source["timeoutMs"];
	        this.config = this.convertValues(source["config"], config.TranslatorSettings);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class BenchmarkSummary {
	    runId: string;
	    total: number;
	    succeeded: number;
	    failed: number;
	    cancelled: boolean;
	    elapsedMs: number;
	    items: BenchmarkItem[];
	
	    static createFrom(source: any = {}) {
	        return new BenchmarkSummary(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.runId = source["runId"];
	        this.total = source["total"];
	        this.succeeded = source["succeeded"];
	        this.failed = source["failed"];
	        this.cancelled = source["cancelled"];
	        this.elapsedMs = source["elapsedMs"];
	        this.items = this.convertValues(source["items"], BenchmarkItem);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class FunctionHealthStats {
	    func: string;
	    subsystem: string;
	    calls: number;
	    errors: number;
	    timeouts: number;
	    lastDurUs: number;
	    maxDurUs: number;
	    avgDurUs: number;
	    lastError?: string;
	    lastCalledAt: string;
	
	    static createFrom(source: any = {}) {
	        return new FunctionHealthStats(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.func = source["func"];
	        this.subsystem = source["subsystem"];
	        this.calls = source["calls"];
	        this.errors = source["errors"];
	        this.timeouts = source["timeouts"];
	        this.lastDurUs = source["lastDurUs"];
	        this.maxDurUs = source["maxDurUs"];
	        this.avgDurUs = source["avgDurUs"];
	        this.lastError = source["lastError"];
	        this.lastCalledAt = source["lastCalledAt"];
	    }
	}
	export class HookPresetResult {
	    preset: string;
	    enabledNow: number;
	    disabledNow: number;
	    totalActive: number;
	    previousKeys: string[];
	
	    static createFrom(source: any = {}) {
	        return new HookPresetResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.preset = source["preset"];
	        this.enabledNow = source["enabledNow"];
	        this.disabledNow = source["disabledNow"];
	        this.totalActive = source["totalActive"];
	        this.previousKeys = source["previousKeys"];
	    }
	}
	export class HookSample {
	    text: string;
	    atMs: number;
	
	    static createFrom(source: any = {}) {
	        return new HookSample(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.text = source["text"];
	        this.atMs = source["atMs"];
	    }
	}
	export class HookView {
	    key: string;
	    hookCode: string;
	    hookName: string;
	    pid: number;
	    addr: number;
	    ctx: number;
	    ctx2: number;
	    embeddable: boolean;
	    embedding: boolean;
	    muted?: boolean;
	    lastText?: string;
	    objectPath?: string;
	    category: string;
	    dialogueScore: number;
	    hitCount: number;
	    updatesPerSec: number;
	    lastSeenMs: number;
	    history?: HookSample[];
	
	    static createFrom(source: any = {}) {
	        return new HookView(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.hookCode = source["hookCode"];
	        this.hookName = source["hookName"];
	        this.pid = source["pid"];
	        this.addr = source["addr"];
	        this.ctx = source["ctx"];
	        this.ctx2 = source["ctx2"];
	        this.embeddable = source["embeddable"];
	        this.embedding = source["embedding"];
	        this.muted = source["muted"];
	        this.lastText = source["lastText"];
	        this.objectPath = source["objectPath"];
	        this.category = source["category"];
	        this.dialogueScore = source["dialogueScore"];
	        this.hitCount = source["hitCount"];
	        this.updatesPerSec = source["updatesPerSec"];
	        this.lastSeenMs = source["lastSeenMs"];
	        this.history = this.convertValues(source["history"], HookSample);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ImportProfileResult {
	    title: string;
	    hooksAdded: number;
	    mutedAdded: number;
	    glossaryAdded: number;
	    rulesAdded: number;
	    embedOverrideApplied: boolean;
	
	    static createFrom(source: any = {}) {
	        return new ImportProfileResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.title = source["title"];
	        this.hooksAdded = source["hooksAdded"];
	        this.mutedAdded = source["mutedAdded"];
	        this.glossaryAdded = source["glossaryAdded"];
	        this.rulesAdded = source["rulesAdded"];
	        this.embedOverrideApplied = source["embedOverrideApplied"];
	    }
	}
	export class SavedGame {
	    exePath: string;
	    title: string;
	    embedHooks: config.EmbedHook[];
	    mutedHooks?: config.EmbedHook[];
	    pipeline: config.PipelineSettings;
	    embedOverride?: config.EmbedSettings;
	    translatorOverride?: config.TranslatorSettings;
	    autoAttach: boolean;
	    runningPid: number;
	    attached: boolean;
	
	    static createFrom(source: any = {}) {
	        return new SavedGame(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.exePath = source["exePath"];
	        this.title = source["title"];
	        this.embedHooks = this.convertValues(source["embedHooks"], config.EmbedHook);
	        this.mutedHooks = this.convertValues(source["mutedHooks"], config.EmbedHook);
	        this.pipeline = this.convertValues(source["pipeline"], config.PipelineSettings);
	        this.embedOverride = this.convertValues(source["embedOverride"], config.EmbedSettings);
	        this.translatorOverride = this.convertValues(source["translatorOverride"], config.TranslatorSettings);
	        this.autoAttach = source["autoAttach"];
	        this.runningPid = source["runningPid"];
	        this.attached = source["attached"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class SmartAutoEmbedResult {
	    enabledNow: number;
	    totalActive: number;
	    totalEmbeddable: number;
	
	    static createFrom(source: any = {}) {
	        return new SmartAutoEmbedResult(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.enabledNow = source["enabledNow"];
	        this.totalActive = source["totalActive"];
	        this.totalEmbeddable = source["totalEmbeddable"];
	    }
	}
	export class Status {
	    hostReady: boolean;
	    hostError: string;
	    attached: boolean;
	    gamePath: string;
	    gameName: string;
	    engine: string;
	    is64: boolean;
	    pids: number[];
	    provider: string;
	    fallbackProvider: string;
	    paused: boolean;
	    debugMode: boolean;
	    debugRealTrans: boolean;
	
	    static createFrom(source: any = {}) {
	        return new Status(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.hostReady = source["hostReady"];
	        this.hostError = source["hostError"];
	        this.attached = source["attached"];
	        this.gamePath = source["gamePath"];
	        this.gameName = source["gameName"];
	        this.engine = source["engine"];
	        this.is64 = source["is64"];
	        this.pids = source["pids"];
	        this.provider = source["provider"];
	        this.fallbackProvider = source["fallbackProvider"];
	        this.paused = source["paused"];
	        this.debugMode = source["debugMode"];
	        this.debugRealTrans = source["debugRealTrans"];
	    }
	}
	export class TelemetryEvent {
	    seq: number;
	    timestamp: string;
	    unixMs: number;
	    level: string;
	    subsystem: string;
	    func: string;
	    msg: string;
	    durationUs?: number;
	    fields?: Record<string, any>;
	
	    static createFrom(source: any = {}) {
	        return new TelemetryEvent(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.seq = source["seq"];
	        this.timestamp = source["timestamp"];
	        this.unixMs = source["unixMs"];
	        this.level = source["level"];
	        this.subsystem = source["subsystem"];
	        this.func = source["func"];
	        this.msg = source["msg"];
	        this.durationUs = source["durationUs"];
	        this.fields = source["fields"];
	    }
	}
	export class TelemetrySnapshot {
	    events: TelemetryEvent[];
	    stats: FunctionHealthStats[];
	    droppedEvents: number;
	
	    static createFrom(source: any = {}) {
	        return new TelemetrySnapshot(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.events = this.convertValues(source["events"], TelemetryEvent);
	        this.stats = this.convertValues(source["stats"], FunctionHealthStats);
	        this.droppedEvents = source["droppedEvents"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class UnityFontStatus {
	    installed: boolean;
	    count: number;
	    dir: string;
	    location: string;
	    appDataDir: string;
	    appDir: string;
	    downloading: boolean;
	    progress: number;
	    message: string;
	    error: string;
	
	    static createFrom(source: any = {}) {
	        return new UnityFontStatus(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.installed = source["installed"];
	        this.count = source["count"];
	        this.dir = source["dir"];
	        this.location = source["location"];
	        this.appDataDir = source["appDataDir"];
	        this.appDir = source["appDir"];
	        this.downloading = source["downloading"];
	        this.progress = source["progress"];
	        this.message = source["message"];
	        this.error = source["error"];
	    }
	}

}

export namespace translator {
	
	export class LlamaCppStatus {
	    running: boolean;
	    ready: boolean;
	    pid: number;
	    port: number;
	    baseUrl: string;
	    modelPath: string;
	    modelName: string;
	    lastError: string;
	    recentLogs: string;
	
	    static createFrom(source: any = {}) {
	        return new LlamaCppStatus(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.running = source["running"];
	        this.ready = source["ready"];
	        this.pid = source["pid"];
	        this.port = source["port"];
	        this.baseUrl = source["baseUrl"];
	        this.modelPath = source["modelPath"];
	        this.modelName = source["modelName"];
	        this.lastError = source["lastError"];
	        this.recentLogs = source["recentLogs"];
	    }
	}

}

export namespace updater {
	
	export class Status {
	    state: string;
	    currentVersion: string;
	    latestVersion: string;
	    tagName: string;
	    releaseName: string;
	    releaseNotes: string;
	    releaseUrl: string;
	    publishedAt: string;
	    assetName: string;
	    assetUrl: string;
	    assetSize: number;
	    assetSha256: string;
	    progress: number;
	    downloadedBytes: number;
	    totalBytes: number;
	    lastCheckedAt: string;
	    writable: boolean;
	    prerelease: boolean;
	    error: string;
	    updatedFrom: string;
	
	    static createFrom(source: any = {}) {
	        return new Status(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.state = source["state"];
	        this.currentVersion = source["currentVersion"];
	        this.latestVersion = source["latestVersion"];
	        this.tagName = source["tagName"];
	        this.releaseName = source["releaseName"];
	        this.releaseNotes = source["releaseNotes"];
	        this.releaseUrl = source["releaseUrl"];
	        this.publishedAt = source["publishedAt"];
	        this.assetName = source["assetName"];
	        this.assetUrl = source["assetUrl"];
	        this.assetSize = source["assetSize"];
	        this.assetSha256 = source["assetSha256"];
	        this.progress = source["progress"];
	        this.downloadedBytes = source["downloadedBytes"];
	        this.totalBytes = source["totalBytes"];
	        this.lastCheckedAt = source["lastCheckedAt"];
	        this.writable = source["writable"];
	        this.prerelease = source["prerelease"];
	        this.error = source["error"];
	        this.updatedFrom = source["updatedFrom"];
	    }
	}

}

