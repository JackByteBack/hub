!function (e) {
    var t = {};
    function s(i) {
        if (t[i])
            return t[i].exports;
        var r = t[i] = {
            i: i,
            l: !1,
            exports: {}
        };
        return e[i].call(r.exports, r, r.exports, s),
            r.l = !0,
            r.exports
    }
    s.m = e,
        s.c = t,
        s.d = function (e, t, i) {
            s.o(e, t) || Object.defineProperty(e, t, {
                enumerable: !0,
                get: i
            })
        }
        ,
        s.r = function (e) {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                value: "Module"
            }),
                Object.defineProperty(e, "__esModule", {
                    value: !0
                })
        }
        ,
        s.t = function (e, t) {
            if (1 & t && (e = s(e)),
                8 & t)
                return e;
            if (4 & t && "object" == typeof e && e && e.__esModule)
                return e;
            var i = Object.create(null);
            if (s.r(i),
                Object.defineProperty(i, "default", {
                    enumerable: !0,
                    value: e
                }),
                2 & t && "string" != typeof e)
                for (var r in e)
                    s.d(i, r, function (t) {
                        return e[t]
                    }
                        .bind(null, r));
            return i
        }
        ,
        s.n = function (e) {
            var t = e && e.__esModule ? function () {
                return e.default
            }
                : function () {
                    return e
                }
                ;
            return s.d(t, "a", t),
                t
        }
        ,
        s.o = function (e, t) {
            return Object.prototype.hasOwnProperty.call(e, t)
        }
        ,
        s.p = "/",
        s(s.s = 2)
}({
    "02626d508b2193f30fcb": function (e, t, s) {
        "use strict";
        e.exports = {
            PrefersReducedMotion: !1,
            IsRTL: !1,
            IsTouch: !1,
            Slide: {
                Selector: ".item-container",
                duration: 1
            },
            Fade: {
                duration: .5
            },
            Item: {
                Selector: ".item-container .gallery-item",
                ConstructorFunction: s("b1010bb8596a690f6a6d")
            },
            DotNav: {
                Selector: ".dotnav"
            },
            PaddleNav: {
                Selector: ".paddlenav"
            },
            ChapterPlayer: {
                defaultEase: e => e
            },
            FadeCaptionOnChange: {
                ItemSelector: ".captions-gallery [data-captions-gallery-item]"
            },
            TabNav: {
                ItemSelector: ".tablist-wrapper li",
                RoamingTabIndexSelector: "a"
            },
            SwipeDetect: {
                DesktopSwipe: !1,
                LimitIndexChange: !0,
                movementRateMultiplier: 1.5,
                velocityMultiplier: 8
            },
            SwipeDrag: {
                DesktopSwipe: !1,
                movementRateMultiplier: 1.5,
                velocityMultiplier: 8
            },
            InitialIndexFromHashLink: {
                Enabled: !1,
                ScrollReset: !1
            },
            Scroll: {
                ClientWidthCssVar: !1
            },
            Theme: {
                classPrefix: "theme"
            },
            Events: {
                ITEM_CHANGE_INITIATED: "ITEM_CHANGE_INITIATED",
                ITEM_CHANGE_OCCURRED: "ITEM_CHANGE_OCCURRED",
                ITEM_CHANGE_COMPLETED: "ITEM_CHANGE_COMPLETED"
            }
        }
    },
    "03243fd55587e43b0fe3": function (e, t, s) {
        "use strict";
        const i = s("989c00b8245eaf938b3f")
            , r = s("100c9fff68a57610a178")
            , n = s("e14a2dca4d4e530ff166")
            , a = s("15c893bd59a646709848")
            , o = function (e) {
                for (let t in e) {
                    let s = e[t];
                    if (-1 === i.KeyframeJSONReservedWords.indexOf(t) && Array.isArray(s))
                        return !0
                }
                return !1
            };
        e.exports = function (e) {
            if (void 0 !== e.cssClass || void 0 !== e.style) {
                if (o(e))
                    throw "CSS Keyframes cannot tween values, please use multiple keyframes instead";
                return a
            }
            if (o(e))
                return r;
            if (e.event)
                return n;
            throw delete e.anchors,
            `Could not determine tween type based on ${JSON.stringify(e)}`
        }
    },
    "048cb669e0708ebf9629": function (e, t, s) {
        "use strict";
        const i = s("560dbdf6128482b8ed1e")
            , r = s("9f16083eefb91be55d49")
            , n = s("18d16f538f13a0657dbb")
            , a = s("989c00b8245eaf938b3f")
            , o = s("bb45c58f791247a8a9c1")
            , h = s("f39ade6e1db4b0b57999")
            , l = s("8b9a62698e2024c668ad")
            , c = s("d6a5a2f53980230fe9aa")
            , u = s("2439ebf272610f59b73f")
            , d = s("b55c0f5884bf1cc132ef")
            , m = {};
        "undefined" != typeof window && (m.create = s("68938e58d748d4e25763"),
            m.update = s("b1b54fda55d55b085a91"),
            m.draw = s("79e704c653d520f6b44b"));
        let f = 0;
        e.exports = class extends i {
            constructor(e, t) {
                super(),
                    this.anim = t,
                    this.element = e,
                    this.name = this.name || e.getAttribute("data-anim-scroll-group"),
                    this.isEnabled = !0,
                    this.position = new h,
                    this.metrics = new c,
                    this.metrics.add(this.element),
                    this.expressionParser = new u(this),
                    this.boundsMin = 0,
                    this.boundsMax = 0,
                    this.timelineUpdateRequired = !1,
                    this._keyframesDirty = !1,
                    this.viewableRange = this.createViewableRange(),
                    this.defaultEase = a.KeyframeDefaults.ease,
                    this.keyframeControllers = [],
                    this.updateProgress(this.getPosition()),
                    this.onDOMRead = this.onDOMRead.bind(this),
                    this.onDOMWrite = this.onDOMWrite.bind(this),
                    this.gui = null,
                    this.computedStyleCache = {},
                    this.destroyed = !1,
                    this.finalizeInit()
            }
            finalizeInit() {
                this.element._animInfo = new o(this, null, !0),
                    this.setupRAFEmitter()
            }
            destroy() {
                this.destroyed = !0,
                    this.expressionParser.destroy(),
                    this.expressionParser = null;
                for (let e = 0, t = this.keyframeControllers.length; e < t; e++)
                    this.keyframeControllers[e].destroy();
                this.keyframeControllers = null,
                    this.position = null,
                    this.viewableRange = null,
                    this.gui && (this.gui.destroy(),
                        this.gui = null),
                    this.metrics.destroy(),
                    this.metrics = null,
                    this.rafEmitter.destroy(),
                    this.rafEmitter = null,
                    this.anim = null,
                    this.element._animInfo && this.element._animInfo.group === this && (this.element._animInfo.group = null,
                        this.element._animInfo = null),
                    this.element = null,
                    this.isEnabled = !1,
                    super.destroy()
            }
            removeKeyframeController(e) {
                return e.destroyed || !this.keyframeControllers.includes(e) ? Promise.resolve() : (e._allKeyframes.forEach((e => e.markedForRemoval = !0)),
                    this.keyframesDirty = !0,
                    new Promise((t => {
                        m.draw((() => {
                            const s = this.keyframeControllers.indexOf(e);
                            -1 !== s ? (this.keyframeControllers.splice(s, 1),
                                e.onDOMWrite(),
                                e.destroy(),
                                this.gui && this.gui.create(),
                                t()) : t()
                        }
                        ))
                    }
                    )))
            }
            remove() {
                return this.anim && this.anim.removeGroup(this)
            }
            clear() {
                return Promise.all(this.keyframeControllers.map((e => this.removeKeyframeController(e))))
            }
            setupRAFEmitter(e) {
                this.rafEmitter && this.rafEmitter.destroy(),
                    this.rafEmitter = e || new m.create,
                    this.rafEmitter.on("update", this.onDOMRead),
                    this.rafEmitter.on("draw", this.onDOMWrite),
                    this.rafEmitter.once("external", (() => this.reconcile()))
            }
            requestDOMChange() {
                return !!this.isEnabled && this.rafEmitter.run()
            }
            onDOMRead() {
                this.keyframesDirty && this.onKeyframesDirty();
                for (let e = 0, t = this.keyframeControllers.length; e < t; e++)
                    this.keyframeControllers[e].onDOMRead(this.position.local)
            }
            onDOMWrite() {
                this.position.lastPosition <= this.boundsMin && this.position.localUnclamped > this.boundsMin ? (this.trigger(a.EVENTS.ON_TIMELINE_START, this),
                    this.trigger("start", this)) : this.position.lastPosition >= this.boundsMin && this.position.localUnclamped < this.boundsMin && (this.trigger(a.EVENTS.ON_TIMELINE_START + ":reverse", this),
                        this.trigger("start:reverse", this)),
                    this.trigger(a.EVENTS.ON_TIMELINE_UPDATE, this.position.local),
                    this.trigger("update", this.position.local);
                for (let e = 0, t = this.keyframeControllers.length; e < t; e++)
                    this.keyframeControllers[e].onDOMWrite();
                this.needsUpdate() && this.requestDOMChange(),
                    this.performTimelineDispatch(),
                    this.computedStyleCache = {}
            }
            performTimelineDispatch() {
                this.position.lastPosition < this.boundsMax && this.position.local === this.boundsMax ? (this.trigger(a.EVENTS.ON_TIMELINE_COMPLETE, this),
                    this.trigger("complete", this)) : this.position.lastPosition >= this.boundsMax && this.position.localUnclamped < this.boundsMax && (this.trigger(a.EVENTS.ON_TIMELINE_COMPLETE + ":reverse", this),
                        this.trigger("complete:reverse", this)),
                    this.position.lastPosition = this.position.localUnclamped,
                    null !== this.gui && this.gui.onScrollUpdate(this.position)
            }
            updateTimeline(e) {
                if (!this.isEnabled)
                    return !1;
                void 0 === e && (e = this.getPosition()),
                    this.updateProgress(e);
                let t = this.position.lastPosition === this.boundsMin || this.position.lastPosition === this.boundsMax
                    , s = this.position.localUnclamped === this.boundsMin || this.position.localUnclamped === this.boundsMax;
                if (!this.timelineUpdateRequired && t && s && this.position.lastPosition === e)
                    return void (this.position.local = this.position.localUnclamped);
                if (this.timelineUpdateRequired || this.position.localUnclamped > this.boundsMin && this.position.localUnclamped < this.boundsMax)
                    return this.requestDOMChange(),
                        void (this.timelineUpdateRequired = !1);
                let i = this.position.lastPosition > this.boundsMin && this.position.lastPosition < this.boundsMax
                    , r = this.position.localUnclamped <= this.boundsMin || this.position.localUnclamped >= this.boundsMax;
                if (i && r)
                    return this.requestDOMChange(),
                        void (this.timelineUpdateRequired = !1);
                const n = this.position.lastPosition < this.boundsMin && this.position.localUnclamped > this.boundsMax
                    , a = this.position.lastPosition > this.boundsMax && this.position.localUnclamped < this.boundsMax;
                (n || a) && (this.requestDOMChange(),
                    this.timelineUpdateRequired = !1),
                    null !== this.gui && this.gui.onScrollUpdate(this.position)
            }
            needsUpdate() {
                if (this._keyframesDirty)
                    return !0;
                for (let e = 0, t = this.keyframeControllers.length; e < t; e++)
                    if (this.keyframeControllers[e].needsUpdate())
                        return !0;
                return !1
            }
            addKeyframe(e, t) {
                let s = this.getControllerForTarget(e);
                return null === s && (s = new d(this, e),
                    this.keyframeControllers.push(s)),
                    this.keyframesDirty = !0,
                    s.addKeyframe(t)
            }
            addEvent(e, t) {
                t.event = t.event || "Generic-Event-Name-" + f++;
                let s = void 0 !== t.end && t.end !== t.start;
                const i = this.addKeyframe(e, t);
                return s ? (t.onEnterOnce && i.controller.once(t.event + ":enter", t.onEnterOnce),
                    t.onExitOnce && i.controller.once(t.event + ":exit", t.onExitOnce),
                    t.onEnter && i.controller.on(t.event + ":enter", t.onEnter),
                    t.onExit && i.controller.on(t.event + ":exit", t.onExit)) : (t.onEventOnce && i.controller.once(t.event, t.onEventOnce),
                        t.onEventReverseOnce && i.controller.once(t.event + ":reverse", t.onEventReverseOnce),
                        t.onEvent && i.controller.on(t.event, t.onEvent),
                        t.onEventReverse && i.controller.on(t.event + ":reverse", t.onEventReverse)),
                    i
            }
            forceUpdate({ waitForNextUpdate: e = !0, silent: t = !1 } = {}) {
                this.isEnabled && (this.refreshMetrics(),
                    this.timelineUpdateRequired = !0,
                    e ? this.keyframesDirty = !0 : this.onKeyframesDirty({
                        silent: t
                    }))
            }
            onKeyframesDirty({ silent: e = !1 } = {}) {
                this.determineActiveKeyframes(),
                    this.keyframesDirty = !1,
                    this.metrics.refreshMetrics(this.element),
                    this.viewableRange = this.createViewableRange();
                for (let e = 0, t = this.keyframeControllers.length; e < t; e++)
                    this.keyframeControllers[e].updateAnimationConstraints();
                this.updateBounds(),
                    this.updateProgress(this.getPosition()),
                    e || this.updateTimeline(),
                    this.gui && this.gui.create()
            }
            refreshMetrics() {
                let e = new Set([this.element]);
                this.keyframeControllers.forEach((t => {
                    e.add(t.element),
                        t._allKeyframes.forEach((t => t.anchors.forEach((t => e.add(t)))))
                }
                )),
                    this.metrics.refreshCollection(e),
                    this.viewableRange = this.createViewableRange()
            }
            reconcile() {
                for (let e = 0, t = this.keyframeControllers.length; e < t; e++)
                    this.keyframeControllers[e].reconcile()
            }
            determineActiveKeyframes(e) {
                e = e || n(Array.from(document.documentElement.classList));
                for (let t = 0, s = this.keyframeControllers.length; t < s; t++)
                    this.keyframeControllers[t].determineActiveKeyframes(e)
            }
            updateBounds() {
                if (0 === this.keyframeControllers.length)
                    return this.boundsMin = 0,
                        void (this.boundsMax = 0);
                let e = {
                    min: Number.POSITIVE_INFINITY,
                    max: Number.NEGATIVE_INFINITY
                };
                for (let t = 0, s = this.keyframeControllers.length; t < s; t++)
                    this.keyframeControllers[t].getBounds(e);
                let t = this.convertTValueToScrollPosition(e.min)
                    , s = this.convertTValueToScrollPosition(e.max);
                s - t < a.pageMetrics.windowHeight ? (e.min = this.convertScrollPositionToTValue(t - .5 * a.pageMetrics.windowHeight),
                    e.max = this.convertScrollPositionToTValue(s + .5 * a.pageMetrics.windowHeight)) : (e.min -= .001,
                        e.max += .001),
                    this.boundsMin = e.min,
                    this.boundsMax = e.max,
                    this.timelineUpdateRequired = !0
            }
            createViewableRange() {
                return new l(this.metrics.get(this.element), a.pageMetrics.windowHeight)
            }
            _onBreakpointChange(e, t) {
                this.keyframesDirty = !0,
                    this.determineActiveKeyframes()
            }
            updateProgress(e) {
                this.hasDuration() ? (this.position.localUnclamped = (e - this.viewableRange.a) / (this.viewableRange.d - this.viewableRange.a),
                    this.position.local = r.clamp(this.position.localUnclamped, this.boundsMin, this.boundsMax)) : this.position.local = this.position.localUnclamped = 0
            }
            _onScroll(e) {
                this.updateTimeline(e)
            }
            convertScrollPositionToTValue(e) {
                return this.hasDuration() ? r.map(e, this.viewableRange.a, this.viewableRange.d, 0, 1) : 0
            }
            convertTValueToScrollPosition(e) {
                return this.hasDuration() ? r.map(e, 0, 1, this.viewableRange.a, this.viewableRange.d) : 0
            }
            hasDuration() {
                return this.viewableRange.a !== this.viewableRange.d
            }
            getPosition() {
                return a.pageMetrics.scrollY
            }
            getControllerForTarget(e) {
                if (!e._animInfo || !e._animInfo.controllers)
                    return null;
                if (e._animInfo.controller && e._animInfo.controller.group === this)
                    return e._animInfo.controller;
                const t = e._animInfo.controllers;
                for (let e = 0, s = t.length; e < s; e++)
                    if (t[e].group === this)
                        return t[e];
                return null
            }
            trigger(e, t) {
                if (void 0 !== this._events[e])
                    for (let s = this._events[e].length - 1; s >= 0; s--)
                        void 0 !== t ? this._events[e][s](t) : this._events[e][s]()
            }
            set keyframesDirty(e) {
                this._keyframesDirty = e,
                    this._keyframesDirty && this.requestDOMChange()
            }
            get keyframesDirty() {
                return this._keyframesDirty
            }
        }
    },
    "0adaaac5fc08b6c14cfa": function (e, t, s) {
        "use strict";
        e.exports = s("67f1696ed2f1f05da586")("warn")
    },
    "0d9f864dc47753042dcb": function (e, t, s) {
        "use strict";
        e.exports = () => Math.random().toString(16).slice(-4)
    },
    "0dd86e5712dabaa34ab3": function (e, t, s) {
        "use strict";
        e.exports = {
            ALERT: "alert",
            ALERTDIALOG: "alertdialog",
            BUTTON: "button",
            CHECKBOX: "checkbox",
            DIALOG: "dialog",
            GRIDCELL: "gridcell",
            LINK: "link",
            LOG: "log",
            MARQUEE: "marquee",
            MENUITEM: "menuitem",
            MENUITEMCHECKBOX: "menuitemcheckbox",
            MENUITEMRADIO: "menuitemradio",
            OPTION: "option",
            PROGRESSBAR: "progressbar",
            RADIO: "radio",
            SCROLLBAR: "scrollbar",
            SLIDER: "slider",
            SPINBUTTON: "spinbutton",
            STATUS: "status",
            SWITCH: "switch",
            TAB: "tab",
            TABPANEL: "tabpanel",
            TEXTBOX: "textbox",
            TIMER: "timer",
            TOOLTIP: "tooltip",
            TREEITEM: "treeitem",
            COMBOBOX: "combobox",
            GRID: "grid",
            LISTBOX: "listbox",
            MENU: "menu",
            MENUBAR: "menubar",
            RADIOGROUP: "radiogroup",
            TABLIST: "tablist",
            TREE: "tree",
            TREEGRID: "treegrid",
            ARTICLE: "article",
            COLUMNHEADER: "columnheader",
            DEFINITION: "definition",
            DIRECTORY: "directory",
            DOCUMENT: "document",
            GROUP: "group",
            HEADING: "heading",
            IMG: "img",
            LIST: "list",
            LISTITEM: "listitem",
            MATH: "math",
            NOTE: "note",
            PRESENTATION: "presentation",
            REGION: "region",
            ROW: "row",
            ROWGROUP: "rowgroup",
            ROWHEADER: "rowheader",
            SEPARATOR: "separator",
            TOOLBAR: "toolbar",
            APPLICATION: "application",
            BANNER: "banner",
            COMPLEMENTARY: "complementary",
            CONTENTINFO: "contentinfo",
            FORM: "form",
            MAIN: "main",
            NAVIGATION: "navigation",
            SEARCH: "search"
        }
    },
    "100c9fff68a57610a178": function (e, t, s) {
        "use strict";
        const i = s("989c00b8245eaf938b3f")
            , r = s("39aeb258553c81991b0a")
            , n = s("785589ecd0724a5b74a3")
            , a = s("9f16083eefb91be55d49")
            , o = s("d96e6e5c9ee0a7b049a0")
            , h = s("d2ce555fcd25f5983b83")
            , l = s("496474a4a9a27dc3a725")
            , c = s("18d16f538f13a0657dbb")
            , u = s("1f51bfad6fe4db62f780")
            , d = s("a5a89c99980108890e7d")
            , m = s("0d9f864dc47753042dcb")
            , { cssAttributes: f, suffixFreeAttributes: p, domAttributes: b } = s("994ed4525077fdddceaa");
        class _ {
            constructor(e, t) {
                this.controller = e,
                    this.anchors = [],
                    this.jsonProps = t,
                    this.ease = e.group.defaultEase,
                    this.easeFunction = o.linear,
                    this.start = 0,
                    this.end = 0,
                    this.localT = 0,
                    this.curvedT = 0,
                    this.id = 0,
                    this.event = "",
                    this.needsEventDispatch = !1,
                    this.snapAtCreation = !1,
                    this.isEnabled = !1,
                    this.animValues = {},
                    this.breakpointMask = i.KeyframeDefaults.breakpointMask,
                    this.disabledWhen = [],
                    this.keyframeType = i.KeyframeTypes.Interpolation,
                    this.hold = !1,
                    this.preserveState = !1,
                    this.markedForRemoval = !1;
                let s = !1;
                Object.defineProperty(this, "hidden", {
                    get: () => s,
                    set(t) {
                        s = t,
                            e.group.keyframesDirty = !0
                    }
                }),
                    this.uuid = m(),
                    this.destroyed = !1
            }
            destroy() {
                this.destroyed = !0,
                    this.controller = null,
                    this.disabledWhen = null,
                    this.anchors = null,
                    this.jsonProps = null,
                    this.easeFunction = null,
                    this.animValues = null
            }
            remove() {
                return this.controller && this.controller.removeKeyframe(this)
            }
            parseOptions(e) {
                this.jsonProps = e,
                    e.relativeTo && console.error(`KeyframeError: relativeTo has been removed. Use 'anchors' property instead. Found 'relativeTo':"${e.relativeTo}"`),
                    void 0 === e.end && void 0 === e.duration && (e.end = e.start),
                    "" !== e.anchors && e.anchors ? (this.anchors = [],
                        e.anchors = Array.isArray(e.anchors) ? e.anchors : [e.anchors],
                        e.anchors.forEach(((t, s) => {
                            let i = u(t, this.controller.group.element);
                            if (!i) {
                                let i = "";
                                return "string" == typeof t && (i = " Provided value was a string, so a failed attempt was made to find anchor with the provided querystring in group.element, or in the document."),
                                    void console.warn("Keyframe on", this.controller.element, ` failed to find anchor at index ${s} in array`, e.anchors, `. Anchors must be JS Object references, Elements references, or valid query selector strings. ${i}`)
                            }
                            this.anchors.push(i),
                                this.controller.group.metrics.add(i)
                        }
                        ))) : (this.anchors = [],
                            e.anchors = []),
                    e.ease ? this.ease = parseFloat(e.ease) : e.ease = this.ease,
                    e.hasOwnProperty("snapAtCreation") ? this.snapAtCreation = e.snapAtCreation : e.snapAtCreation = this.snapAtCreation,
                    e.easeFunction || (e.easeFunction = i.KeyframeDefaults.easeFunctionString),
                    e.breakpointMask ? this.breakpointMask = e.breakpointMask : e.breakpointMask = this.breakpointMask,
                    e.disabledWhen ? this.disabledWhen = Array.isArray(e.disabledWhen) ? e.disabledWhen : [e.disabledWhen] : e.disabledWhen = this.disabledWhen,
                    e.hasOwnProperty("hold") ? this.hold = e.hold : e.hold = this.hold,
                    e.hasOwnProperty("preserveState") ? this.preserveState = e.preserveState : e.preserveState = i.KeyframeDefaults.preserveState,
                    this.easeFunction = o[e.easeFunction],
                    o.hasOwnProperty(e.easeFunction) || (e.easeFunction.includes("bezier") ? this.easeFunction = h.fromCSSString(e.easeFunction) : e.easeFunction.includes("spring") ? this.easeFunction = l.fromCSSString(e.easeFunction) : console.error("Keyframe parseOptions cannot find 'easeFunction' named '" + e.easeFunction + "'"));
                for (let t in e) {
                    if (-1 !== i.KeyframeJSONReservedWords.indexOf(t))
                        continue;
                    let s = e[t];
                    if (Array.isArray(s)) {
                        if (1 === s.length && (s[1] = s[0],
                            s[0] = null),
                            void 0 === this.controller.tweenProps[t] || !this.controller._ownerIsElement) {
                            let a = 0;
                            this.controller._ownerIsElement || (a = this.controller.element[t] || 0);
                            const o = t.startsWith("--");
                            let h = s[2] || (o || p.includes(t) ? void 0 : "px")
                                , l = this.controller.group.anim.plugins.keyframe.reduce(((s, i) => s || i.parseProp.call(this, e, t)), null);
                            if (!l && this.controller._ownerIsElement)
                                if (o || f.includes(t)) {
                                    let s = d(t)
                                        , r = e.round || ["zIndex"].includes(s);
                                    a = parseFloat(this.controller.getTargetComputedStyle().getPropertyValue(s)),
                                        isNaN(a) && (a = 0),
                                        l = new n(a, i.KeyframeDefaults.epsilon, this.snapAtCreation, t, r, h),
                                        this.controller.cssAttributes.push(l)
                                } else
                                    b.includes(t) && (l = new r(a, i.KeyframeDefaults.epsilon, this.snapAtCreation, t, e.round, h),
                                        this.controller.domAttributes.push(l));
                            l || (l = new r(a, i.KeyframeDefaults.epsilon, this.snapAtCreation, t, e.round, h)),
                                this.controller.tweenProps[t] = l
                        }
                        this.animValues[t] = this.controller.group.expressionParser.parseArray(this, s),
                            this.controller.tweenProps[t].calculateEpsilon(e, this.animValues[t])
                    }
                }
                this.keyframeType = this.hold ? i.KeyframeTypes.InterpolationForward : i.KeyframeTypes.Interpolation,
                    e.event && (this.event = e.event)
            }
            overwriteProps(e) {
                this.animValues = {};
                let t = Object.assign({}, this.jsonProps, e);
                this.controller.updateKeyframe(this, t)
            }
            updateLocalProgress(e) {
                if (this.start === this.end || e < this.start || e > this.end)
                    return this.localT = e < this.start ? this.hold ? this.localT : 0 : e > this.end ? 1 : 0,
                        void (this.curvedT = this.easeFunction(this.localT));
                const t = (e - this.start) / (this.end - this.start)
                    , s = this.hold ? this.localT : 0;
                this.localT = a.clamp(t, s, 1),
                    this.curvedT = this.easeFunction(this.localT)
            }
            reconcile(e) {
                this.controller.tweenProps[e].reconcile(this.animValues[e], this.curvedT) && (this.needsEventDispatch || (this.needsEventDispatch = !0,
                    this.controller.keyframesRequiringDispatch.push(this)))
            }
            reset(e) {
                this.localT = e || 0;
                let t = this.ease;
                this.ease = 1;
                for (let e in this.animValues)
                    this.reconcile(e);
                this.ease = t
            }
            onDOMRead(e) {
                let t = this.controller.tweenProps[e].update(this.animValues[e], this.curvedT, this.ease);
                return "" === this.event || this.needsEventDispatch || t && (this.needsEventDispatch = !0,
                    this.controller.keyframesRequiringDispatch.push(this)),
                    t
            }
            isInRange(e) {
                return e >= this.start && e <= this.end
            }
            setEnabled(e) {
                e = e || c(Array.from(document.documentElement.classList));
                let t = -1 !== this.breakpointMask.indexOf(i.pageMetrics.breakpoint)
                    , s = !1;
                return this.disabledWhen.length > 0 && (s = this.disabledWhen.some((t => void 0 !== e[t]))),
                    this.isEnabled = t && !s,
                    this.isEnabled
            }
            evaluateConstraints() {
                this.start = this.controller.group.expressionParser.parseTimeValue(this, this.jsonProps.start),
                    this.end = this.controller.group.expressionParser.parseTimeValue(this, this.jsonProps.end),
                    this.evaluateInterpolationConstraints()
            }
            evaluateInterpolationConstraints() {
                for (let e in this.animValues) {
                    let t = this.jsonProps[e];
                    this.animValues[e] = this.controller.group.expressionParser.parseArray(this, t)
                }
            }
        }
        _.DATA_ATTRIBUTE = "data-anim-tween",
            e.exports = _
    },
    "10359fe3adc560f441d7": function (e, t, s) {
        "use strict";
        e.exports = {
            beforeCreate() {
                this.clampedIndex = !0
            },
            wrappedIndex(e) {
                return Math.max(0, Math.min(e, this._items.length - 1))
            }
        }
    },
    "15c893bd59a646709848": function (e, t, s) {
        "use strict";
        const i = s("100c9fff68a57610a178")
            , r = s("989c00b8245eaf938b3f")
            , n = s("39aeb258553c81991b0a");
        class a extends i {
            constructor(e, t) {
                super(e, t),
                    this.keyframeType = r.KeyframeTypes.CSSClass,
                    this._triggerType = a.TRIGGER_TYPE_CSS_CLASS,
                    this.cssClass = "",
                    this.friendlyName = "",
                    this.style = {
                        on: null,
                        off: null
                    },
                    this.toggle = r.KeyframeDefaults.toggle,
                    this.isApplied = !1
            }
            parseOptions(e) {
                if (!this.controller._ownerIsElement)
                    throw new TypeError("CSS Keyframes cannot be applied to JS Objects");
                if (e.x = void 0,
                    e.y = void 0,
                    e.z = void 0,
                    e.scale = void 0,
                    e.scaleX = void 0,
                    e.scaleY = void 0,
                    e.rotationX = void 0,
                    e.rotationY = void 0,
                    e.rotationZ = void 0,
                    e.rotation = void 0,
                    e.opacity = void 0,
                    e.hold = void 0,
                    void 0 !== e.toggle && (this.toggle = e.toggle),
                    void 0 !== e.cssClass)
                    this._triggerType = a.TRIGGER_TYPE_CSS_CLASS,
                        this.cssClass = e.cssClass,
                        this.friendlyName = "." + this.cssClass,
                        void 0 === this.controller.tweenProps.targetClasses && (this.controller.tweenProps.targetClasses = {
                            add: [],
                            remove: []
                        });
                else {
                    if (void 0 === e.style || !this.isValidStyleProperty(e.style))
                        throw new TypeError("KeyframeCSSClass no 'cssClass` property found. If using `style` property its also missing or invalid");
                    if (this._triggerType = a.TRIGGER_TYPE_STYLE_PROPERTY,
                        this.style = e.style,
                        this.friendlyName = "style",
                        this.toggle = void 0 !== this.style.off || this.toggle,
                        this.toggle && void 0 === this.style.off) {
                        this.style.off = {};
                        for (let e in this.style.on)
                            this.style.off[e] = ""
                    }
                    void 0 === this.controller.tweenProps.targetStyles && (this.controller.tweenProps.targetStyles = {})
                }
                if (void 0 === e.end && (e.end = e.start),
                    e.toggle = this.toggle,
                    this._triggerType === a.TRIGGER_TYPE_CSS_CLASS)
                    this.isApplied = this.controller.element.classList.contains(this.cssClass);
                else {
                    let e = getComputedStyle(this.controller.element);
                    this.isApplied = !0;
                    for (let t in this.style.on)
                        if (e[t] !== this.style.on[t]) {
                            this.isApplied = !1;
                            break
                        }
                }
                i.prototype.parseOptions.call(this, e),
                    this.animValues[this.friendlyName] = [0, 0],
                    void 0 === this.controller.tweenProps[this.friendlyName] && (this.controller.tweenProps[this.friendlyName] = new n(0, 1, !1, this.friendlyName)),
                    this.keyframeType = r.KeyframeTypes.CSSClass
            }
            updateLocalProgress(e) {
                this.isApplied && !this.toggle || (this.start !== this.end ? !this.isApplied && e >= this.start && e <= this.end ? this._apply() : this.isApplied && this.toggle && (e < this.start || e > this.end) && this._unapply() : !this.isApplied && e >= this.start ? this._apply() : this.isApplied && this.toggle && e < this.start && this._unapply())
            }
            _apply() {
                if (this._triggerType === a.TRIGGER_TYPE_CSS_CLASS)
                    this.controller.tweenProps.targetClasses.add.push(this.cssClass),
                        this.controller.needsClassUpdate = !0;
                else {
                    for (let e in this.style.on)
                        this.controller.tweenProps.targetStyles[e] = this.style.on[e];
                    this.controller.needsStyleUpdate = !0
                }
                this.isApplied = !0
            }
            _unapply() {
                if (this._triggerType === a.TRIGGER_TYPE_CSS_CLASS)
                    this.controller.tweenProps.targetClasses.remove.push(this.cssClass),
                        this.controller.needsClassUpdate = !0;
                else {
                    for (let e in this.style.off)
                        this.controller.tweenProps.targetStyles[e] = this.style.off[e];
                    this.controller.needsStyleUpdate = !0
                }
                this.isApplied = !1
            }
            isValidStyleProperty(e) {
                if (!e.hasOwnProperty("on"))
                    return !1;
                if ("object" != typeof e.on)
                    throw new TypeError("KeyframeCSSClass `style` property should be in the form of: {on:{visibility:'hidden', otherProperty: 'value'}}");
                if (this.toggle && e.hasOwnProperty("off") && "object" != typeof e.off)
                    throw new TypeError("KeyframeCSSClass `style` property should be in the form of: {on:{visibility:'hidden', otherProperty: 'value'}}");
                return !0
            }
            reconcile(e) { }
            onDOMRead(e) { }
            evaluateInterpolationConstraints() { }
        }
        a.TRIGGER_TYPE_CSS_CLASS = 0,
            a.TRIGGER_TYPE_STYLE_PROPERTY = 1,
            a.DATA_ATTRIBUTE = "data-anim-classname",
            e.exports = a
    },
    "18d16f538f13a0657dbb": function (e, t, s) {
        "use strict";
        e.exports = function (e) {
            return e.reduce(((e, t) => (e[t] = t,
                e)), {})
        }
    },
    "1926bb56144d23a496ef": function (e, t, s) {
        "use strict";
        const i = s("048cb669e0708ebf9629")
            , r = s("ce0741ce214e86f46f2f")
            , n = s("9f16083eefb91be55d49");
        let a = 0;
        const o = {};
        "undefined" != typeof window && (o.create = s("68938e58d748d4e25763"));
        class h extends i {
            constructor(e, t) {
                e || ((e = document.createElement("div")).className = "TimeGroup-" + a++),
                    super(e, t),
                    this.name = this.name || e.getAttribute("data-anim-time-group"),
                    this._isPaused = !0,
                    this._repeats = 0,
                    this._isReversed = !1,
                    this._timeScale = 1,
                    this._chapterPlayer = new r(this),
                    this.now = performance.now()
            }
            finalizeInit() {
                if (!this.anim)
                    throw "TimeGroup not instantiated correctly. Please use `AnimSystem.createTimeGroup(el)`";
                this.onPlayTimeUpdate = this.onPlayTimeUpdate.bind(this),
                    super.finalizeInit()
            }
            progress(e) {
                if (void 0 === e)
                    return 0 === this.boundsMax ? 0 : this.position.local / this.boundsMax;
                let t = e * this.boundsMax;
                this.timelineUpdateRequired = !0,
                    this.updateTimeline(t)
            }
            time(e) {
                if (void 0 === e)
                    return this.position.local;
                e = n.clamp(e, this.boundsMin, this.duration),
                    this.timelineUpdateRequired = !0,
                    this.updateTimeline(e)
            }
            play(e) {
                this.reversed(!1),
                    this.isEnabled = !0,
                    this._isPaused = !1,
                    this.time(e),
                    this.now = performance.now(),
                    this._playheadEmitter.run()
            }
            reverse(e) {
                this.reversed(!0),
                    this.isEnabled = !0,
                    this._isPaused = !1,
                    this.time(e),
                    this.now = performance.now(),
                    this._playheadEmitter.run()
            }
            reversed(e) {
                if (void 0 === e)
                    return this._isReversed;
                this._isReversed = e
            }
            restart() {
                this._isReversed ? (this.progress(1),
                    this.reverse(this.time())) : (this.progress(0),
                        this.play(this.time()))
            }
            pause(e) {
                this.time(e),
                    this._isPaused = !0
            }
            paused(e) {
                return void 0 === e ? this._isPaused : (this._isPaused = e,
                    this._isPaused || this.play(),
                    this)
            }
            onPlayTimeUpdate() {
                if (this._isPaused)
                    return;
                let e = performance.now()
                    , t = (e - this.now) / 1e3;
                this.now = e,
                    this._isReversed && (t = -t);
                let s = this.time() + t * this._timeScale;
                if (this._repeats === h.REPEAT_FOREVER || this._repeats > 0) {
                    let e = !1;
                    !this._isReversed && s > this.boundsMax ? (s -= this.boundsMax,
                        e = !0) : this._isReversed && s < 0 && (s = this.boundsMax + s,
                            e = !0),
                        e && (this._repeats = this._repeats === h.REPEAT_FOREVER ? h.REPEAT_FOREVER : this._repeats - 1)
                }
                this.time(s);
                let i = !this._isReversed && this.position.local !== this.duration
                    , r = this._isReversed && 0 !== this.position.local;
                i || r ? this._playheadEmitter.run() : this.paused(!0)
            }
            updateProgress(e) {
                this.hasDuration() ? (this.position.localUnclamped = e,
                    this.position.local = n.clamp(this.position.localUnclamped, this.boundsMin, this.boundsMax)) : this.position.local = this.position.localUnclamped = 0
            }
            updateBounds() {
                if (0 === this.keyframeControllers.length)
                    return this.boundsMin = 0,
                        void (this.boundsMax = 0);
                let e = {
                    min: Number.POSITIVE_INFINITY,
                    max: Number.NEGATIVE_INFINITY
                };
                for (let t = 0, s = this.keyframeControllers.length; t < s; t++)
                    this.keyframeControllers[t].getBounds(e);
                this.boundsMin = 0,
                    this.boundsMax = e.max,
                    this.viewableRange.a = this.viewableRange.b = 0,
                    this.viewableRange.c = this.viewableRange.d = this.boundsMax,
                    this.timelineUpdateRequired = !0
            }
            setupRAFEmitter(e) {
                super.setupRAFEmitter(e),
                    this._playheadEmitter = new o.create,
                    this._playheadEmitter.executor.eventEmitter.on("after:draw", this.onPlayTimeUpdate)
            }
            get duration() {
                return this.keyframesDirty && this.onKeyframesDirty({
                    silent: !0
                }),
                    this.boundsMax
            }
            timeScale(e) {
                return void 0 === e ? this._timeScale : (this._timeScale = e,
                    this)
            }
            repeats(e) {
                if (void 0 === e)
                    return this._repeats;
                this._repeats = e
            }
            getPosition() {
                return this.position.local
            }
            addChapter(e) {
                return this._chapterPlayer.addChapter(e)
            }
            playToChapter(e) {
                return this._chapterPlayer.playToChapter(e)
            }
            convertScrollPositionToTValue(e) {
                return e
            }
            convertTValueToScrollPosition(e) {
                return e
            }
            hasDuration() {
                return this.duration > 0
            }
            destroy() {
                this._chapterPlayer.destroy(),
                    this._playheadEmitter.executor.eventEmitter.off("after:draw", this.onPlayTimeUpdate),
                    this._playheadEmitter.destroy(),
                    this._playheadEmitter = null,
                    super.destroy()
            }
            get timelineProgress() {
                return this.progress()
            }
            set timelineProgress(e) {
                this.progress(e)
            }
            get progressValue() {
                return this.progress()
            }
            set progressValue(e) {
                this.progress(e)
            }
            get timeValue() {
                return this.time()
            }
            set timeValue(e) {
                this.time(e)
            }
        }
        h.REPEAT_FOREVER = -1,
            e.exports = h
    },
    "19d7aeb66f72b8571bd9": function (e, t, s) {
        "use strict";
        const i = s("e74bcc866cf53833f3c4")
            , r = s("d7756d5b864d1ed059fc");
        e.exports = {
            itemsCreated(e) {
                this._items.forEach(((e, t) => {
                    t === this.wrappedIndex(this.currentIndex) ? r(e.el) : i(e.el)
                }
                ))
            },
            onItemChangeCompleted(e) {
                const { previous: t, current: s } = this.selections.completed;
                t && t !== s && i(t.el),
                    r(s.el)
            }
        }
    },
    "1e0f9dba14c11de013b7": function (e, t, s) {
        "use strict";
        var i = s("92ffabb4efcde019ceb6")(s("e71bbc5c417c8a0b8ee5"));
        const r = s("9663601b8c541cc6b84a")
            , n = s("10359fe3adc560f441d7")
            , a = s("7687cf5d7929eea0f8b8")
            , o = s("9e08e93dc9dedf1786ad")
            , h = s("55db0a3123813582788e")
            , l = s("19d7aeb66f72b8571bd9")
            , c = s("54816d082d7453fac06b")
            , u = s("669ca876e133ff251204");
        class d extends i.default {
            constructor(e) {
                super(e),
                    this.galleryWrapper = this.el.querySelector(".gallery"),
                    this.tabNavItems = this.el.querySelectorAll(".dotnav-item"),
                    this.galleryItems = this.el.querySelectorAll(".gallery-item"),
                    this.gallery = null
            }
            mounted() {
                this.setUpGallery(),
                    this.tabNavItems.forEach(((e, t) => {
                        e.addEventListener("click", (e => {
                            e.preventDefault(),
                                this.gallery.animateToItem(t)
                        }
                        ))
                    }
                    )),
                    this.galleryItems.forEach(((e, t) => {
                        e.addEventListener("click", (() => {
                            e.classList.contains("current") || this.gallery.animateToItem(t)
                        }
                        ))
                    }
                    ))
            }
            setUpGallery() {
                if ("S" !== this.pageMetrics.breakpoint || this.gallery)
                    return;
                const e = [{
                    beforeCreate() {
                        this.model.PrefersReducedMotion = document.documentElement.classList.contains("reduced-motion"),
                            this.model.IsRTL = "rtl" === document.documentElement.getAttribute("dir"),
                            this.model.IsTouch = "ontouchstart" in document.documentElement
                    }
                }, n, o, a, h, c]
                    , t = r.withMixins(...e.map(this.applyMixinMask), {
                        excluding: [l]
                    });
                this.gallery = new t({
                    el: this.galleryWrapper
                }),
                    this.gallery.on("ITEM_CHANGE_INITIATED", (e => {
                        this.tabNavItems.forEach((e => e.classList.remove("current"))),
                            this.tabNavItems[e.next.index].classList.add("current")
                    }
                    ))
            }
            applyMixinMask(e) {
                return u.combine([{
                    mixin: e,
                    breakpointMask: "S"
                }, {
                    mixin: null,
                    breakpointMask: "ML"
                }])
            }
            onBreakpointChange() {
                this.setUpGallery()
            }
            static IS_SUPPORTED() {
                return document.documentElement.classList.contains("enhanced")
            }
        }
        e.exports = d
    },
    "1f08afa9d9165d8bee69": function (e, t, s) {
        "use strict";
        var i, r = s("290187186229f5a261f1");
        function n(e) {
            e = e || {},
                this._reset(),
                this.updatePhases(),
                this.eventEmitter = new r,
                this._willRun = !1,
                this._totalSubscribeCount = -1;
            var t = null
                , s = null;
            "undefined" != typeof window ? (t = window.requestAnimationFrame,
                s = window.cancelAnimationFrame) : t = s = function () { }
                ,
                this._requestAnimationFrame = t,
                this._cancelAnimationFrame = s,
                this._boundOnAnimationFrame = this._onAnimationFrame.bind(this),
                this._boundOnExternalAnimationFrame = this._onExternalAnimationFrame.bind(this)
        }
        (i = n.prototype).frameRequestedPhase = "requested",
            i.startPhase = "start",
            i.runPhases = ["update", "external", "draw"],
            i.endPhase = "end",
            i.disabledPhase = "disabled",
            i.beforePhaseEventPrefix = "before:",
            i.afterPhaseEventPrefix = "after:",
            i.subscribe = function (e, t) {
                return this._totalSubscribeCount++,
                    this._nextFrameSubscribers[e.id] || (t ? this._nextFrameSubscribersOrder.unshift(e.id) : this._nextFrameSubscribersOrder.push(e.id),
                        this._nextFrameSubscribers[e.id] = e,
                        this._nextFrameSubscriberArrayLength++,
                        this._nextFrameSubscriberCount++,
                        this._run()),
                    this._totalSubscribeCount
            }
            ,
            i.subscribeImmediate = function (e, t) {
                return this._totalSubscribeCount++,
                    this._subscribers[e.id] || (t ? this._subscribersOrder.splice(this._currentSubscriberIndex + 1, 0, e.id) : this._subscribersOrder.unshift(e.id),
                        this._subscribers[e.id] = e,
                        this._subscriberArrayLength++,
                        this._subscriberCount++),
                    this._totalSubscribeCount
            }
            ,
            i.unsubscribe = function (e) {
                return !!this._nextFrameSubscribers[e.id] && (this._nextFrameSubscribers[e.id] = null,
                    this._nextFrameSubscriberCount--,
                    0 === this._nextFrameSubscriberCount && this._cancel(),
                    !0)
            }
            ,
            i.getSubscribeID = function () {
                return this._totalSubscribeCount += 1
            }
            ,
            i.destroy = function () {
                var e = this._cancel();
                return this.eventEmitter.destroy(),
                    this.eventEmitter = null,
                    this.phases = null,
                    this._subscribers = null,
                    this._subscribersOrder = null,
                    this._nextFrameSubscribers = null,
                    this._nextFrameSubscribersOrder = null,
                    this._rafData = null,
                    this._boundOnAnimationFrame = null,
                    this._onExternalAnimationFrame = null,
                    e
            }
            ,
            i.useExternalAnimationFrame = function (e) {
                if ("boolean" == typeof e) {
                    var t = this._isUsingExternalAnimationFrame;
                    return e && this._animationFrame && (this._cancelAnimationFrame.call(window, this._animationFrame),
                        this._animationFrame = null),
                        !this._willRun || e || this._animationFrame || (this._animationFrame = this._requestAnimationFrame.call(window, this._boundOnAnimationFrame)),
                        this._isUsingExternalAnimationFrame = e,
                        e ? this._boundOnExternalAnimationFrame : t || !1
                }
            }
            ,
            i.updatePhases = function () {
                this.phases || (this.phases = []),
                    this.phases.length = 0,
                    this.phases.push(this.frameRequestedPhase),
                    this.phases.push(this.startPhase),
                    Array.prototype.push.apply(this.phases, this.runPhases),
                    this.phases.push(this.endPhase),
                    this._runPhasesLength = this.runPhases.length,
                    this._phasesLength = this.phases.length
            }
            ,
            i._run = function () {
                if (!this._willRun)
                    return this._willRun = !0,
                        0 === this.lastFrameTime && (this.lastFrameTime = performance.now()),
                        this._animationFrameActive = !0,
                        this._isUsingExternalAnimationFrame || (this._animationFrame = this._requestAnimationFrame.call(window, this._boundOnAnimationFrame)),
                        this.phase === this.disabledPhase && (this.phaseIndex = 0,
                            this.phase = this.phases[this.phaseIndex]),
                        !0
            }
            ,
            i._cancel = function () {
                var e = !1;
                return this._animationFrameActive && (this._animationFrame && (this._cancelAnimationFrame.call(window, this._animationFrame),
                    this._animationFrame = null),
                    this._animationFrameActive = !1,
                    this._willRun = !1,
                    e = !0),
                    this._isRunning || this._reset(),
                    e
            }
            ,
            i._onAnimationFrame = function (e) {
                for (this._subscribers = this._nextFrameSubscribers,
                    this._subscribersOrder = this._nextFrameSubscribersOrder,
                    this._subscriberArrayLength = this._nextFrameSubscriberArrayLength,
                    this._subscriberCount = this._nextFrameSubscriberCount,
                    this._nextFrameSubscribers = {},
                    this._nextFrameSubscribersOrder = [],
                    this._nextFrameSubscriberArrayLength = 0,
                    this._nextFrameSubscriberCount = 0,
                    this.phaseIndex = 0,
                    this.phase = this.phases[this.phaseIndex],
                    this._isRunning = !0,
                    this._willRun = !1,
                    this._didRequestNextRAF = !1,
                    this._rafData.delta = e - this.lastFrameTime,
                    this.lastFrameTime = e,
                    this._rafData.fps = 0,
                    this._rafData.delta >= 1e3 && (this._rafData.delta = 0),
                    0 !== this._rafData.delta && (this._rafData.fps = 1e3 / this._rafData.delta),
                    this._rafData.time = e,
                    this._rafData.naturalFps = this._rafData.fps,
                    this._rafData.timeNow = Date.now(),
                    this.phaseIndex++,
                    this.phase = this.phases[this.phaseIndex],
                    this.eventEmitter.trigger(this.beforePhaseEventPrefix + this.phase),
                    this._currentSubscriberIndex = 0; this._currentSubscriberIndex < this._subscriberArrayLength; this._currentSubscriberIndex++)
                    null !== this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]] && !1 === this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]]._didDestroy && this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]]._onAnimationFrameStart(this._rafData);
                for (this.eventEmitter.trigger(this.afterPhaseEventPrefix + this.phase),
                    this._runPhaseIndex = 0; this._runPhaseIndex < this._runPhasesLength; this._runPhaseIndex++) {
                    for (this.phaseIndex++,
                        this.phase = this.phases[this.phaseIndex],
                        this.eventEmitter.trigger(this.beforePhaseEventPrefix + this.phase),
                        this._currentSubscriberIndex = 0; this._currentSubscriberIndex < this._subscriberArrayLength; this._currentSubscriberIndex++)
                        null !== this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]] && !1 === this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]]._didDestroy && this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]].trigger(this.phase, this._rafData);
                    this.eventEmitter.trigger(this.afterPhaseEventPrefix + this.phase)
                }
                for (this.phaseIndex++,
                    this.phase = this.phases[this.phaseIndex],
                    this.eventEmitter.trigger(this.beforePhaseEventPrefix + this.phase),
                    this._currentSubscriberIndex = 0; this._currentSubscriberIndex < this._subscriberArrayLength; this._currentSubscriberIndex++)
                    null !== this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]] && !1 === this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]]._didDestroy && this._subscribers[this._subscribersOrder[this._currentSubscriberIndex]]._onAnimationFrameEnd(this._rafData);
                this.eventEmitter.trigger(this.afterPhaseEventPrefix + this.phase),
                    this._willRun ? (this.phaseIndex = 0,
                        this.phaseIndex = this.phases[this.phaseIndex]) : this._reset()
            }
            ,
            i._onExternalAnimationFrame = function (e) {
                this._isUsingExternalAnimationFrame && this._onAnimationFrame(e)
            }
            ,
            i._reset = function () {
                this._rafData || (this._rafData = {}),
                    this._rafData.time = 0,
                    this._rafData.delta = 0,
                    this._rafData.fps = 0,
                    this._rafData.naturalFps = 0,
                    this._rafData.timeNow = 0,
                    this._subscribers = {},
                    this._subscribersOrder = [],
                    this._currentSubscriberIndex = -1,
                    this._subscriberArrayLength = 0,
                    this._subscriberCount = 0,
                    this._nextFrameSubscribers = {},
                    this._nextFrameSubscribersOrder = [],
                    this._nextFrameSubscriberArrayLength = 0,
                    this._nextFrameSubscriberCount = 0,
                    this._didEmitFrameData = !1,
                    this._animationFrame = null,
                    this._animationFrameActive = !1,
                    this._isRunning = !1,
                    this._shouldReset = !1,
                    this.lastFrameTime = 0,
                    this._runPhaseIndex = -1,
                    this.phaseIndex = -1,
                    this.phase = this.disabledPhase
            }
            ,
            e.exports = n
    },
    "1f51bfad6fe4db62f780": function (e, t, s) {
        "use strict";
        e.exports = function (e, t) {
            if ("string" != typeof e)
                return e;
            try {
                return (t || document).querySelector(e) || document.querySelector(e)
            } catch (e) {
                return !1
            }
        }
    },
    2: function (e, t, s) {
        e.exports = s("f0a2b002ce28249f7616")
    },
    "20b9139e307ecaf5a0ee": function (e, t, s) {
        "use strict";
        const i = /-?\d*\.?\d+/gm;
        e.exports = {
            getStringNumbers: e => e.match(i).map((e => Number.parseFloat(e))),
            getStringNonNumbers: e => e.split(i),
            reconstructStringWithNumbers(e, t) {
                let s = "";
                for (var i = 0, r = e.length; i < r; i++)
                    s += t[i] + e[i];
                return s += t[r],
                    s
            },
            trim: e => null === e ? e : e.replace(/\s+/gm, " ").trim()
        }
    },
    "20c9c2cf20509a23e58c": function (e, t, s) {
        "use strict";
        var i = s("7eb918e382e2c586283f")
            , r = s("0dd86e5712dabaa34ab3")
            , n = s("764ef685b080ee8b2e05")
            , a = s("75103bc080a6d9841271")
            , o = s("9f538df5cbd300034b4a")
            , h = s("e67e3b0b6b5440e9e2a9")
            , l = h.prototype
            , c = function (e, t) {
                t = t || {},
                    h.call(this, e, {
                        selector: t.selector || "*[role=" + r.OPTION + "]",
                        state: t.state || i.SELECTED
                    })
            }
            , u = c.prototype = Object.create(l);
        u._setTabbingByIndex = function (e) {
            var t = this._navItems[e];
            o(t.getAttribute(this._state)) ? (this.focusedNavItemIndex = e,
                this.selectedNavitemIndex = e,
                this._enableElement(t)) : this._disableElement(t)
        }
            ,
            u.setSelectedItemByIndex = function (e, t) {
                isNaN(this.selectedNavitemIndex) || this._disableElement(this._navItems[this.selectedNavitemIndex]),
                    l.setSelectedItemByIndex.call(this, e, t),
                    this._enableElement(this._navItems[this.selectedNavitemIndex])
            }
            ,
            u.addNavItem = function (e) {
                e && e.nodeType && this._navItems.indexOf(e) < 0 && (o(e.getAttribute(i.DISABLED)) || this._disableElement(e),
                    this._navItems.push(e))
            }
            ,
            u._arrowDown = function (e, t) {
                l._arrowDown.call(this, e, t, !0),
                    this.selectOption(t)
            }
            ,
            u._enableElement = function (e) {
                n(e),
                    e.setAttribute(this._state, "true")
            }
            ,
            u._disableElement = function (e) {
                a(e),
                    e.setAttribute(this._state, "false")
            }
            ,
            u.selectOption = function (e) {
                a(this._navItems[this.selectedNavitemIndex]),
                    l.selectOption.call(this, e),
                    n(this._navItems[this.focusedNavItemIndex])
            }
            ,
            e.exports = c
    },
    "23ab6b4fcd6206e09cd4": function (e, t) {
        e.exports = function () {
            var e = new Float32Array(16);
            return e[0] = 1,
                e[1] = 0,
                e[2] = 0,
                e[3] = 0,
                e[4] = 0,
                e[5] = 1,
                e[6] = 0,
                e[7] = 0,
                e[8] = 0,
                e[9] = 0,
                e[10] = 1,
                e[11] = 0,
                e[12] = 0,
                e[13] = 0,
                e[14] = 0,
                e[15] = 1,
                e
        }
    },
    "2428fd0c3cf7b7ac6e44": function (e, t, s) {
        "use strict";
        var i = s("eea0135b10d234f8ac5a")
            , r = s("db7326be7d957be81041")
            , n = s("f05c6ad6d9dff40681ba")
            , a = function (e, t) {
                t = t || {},
                    this._tabbables = null,
                    this._excludeHidden = t.excludeHidden,
                    this._firstTabbableElement = t.firstFocusElement,
                    this._lastTabbableElement = null,
                    this._relatedTarget = null,
                    this.el = e,
                    this._handleOnFocus = this._handleOnFocus.bind(this)
            }
            , o = a.prototype;
        o.start = function (e) {
            this.updateTabbables(),
                r(this.el, null, this._excludeHidden);
            let t = document.activeElement;
            this._firstTabbableElement ? this.el.contains(document.activeElement) || e || (this._firstTabbableElement.focus(),
                t = this._firstTabbableElement) : console.warn("this._firstTabbableElement is null, CircularTab needs at least one tabbable element."),
                this._relatedTarget = t,
                document.addEventListener("focus", this._handleOnFocus, !0)
        }
            ,
            o.stop = function () {
                n(this.el),
                    document.removeEventListener("focus", this._handleOnFocus, !0)
            }
            ,
            o.updateTabbables = function () {
                this._tabbables = i.getTabbableElements(this.el, this._excludeHidden),
                    this._firstTabbableElement = this._firstTabbableElement || this._tabbables[0],
                    this._lastTabbableElement = this._tabbables[this._tabbables.length - 1]
            }
            ,
            o._handleOnFocus = function (e) {
                if (this.el.contains(e.target))
                    this._relatedTarget = e.target;
                else {
                    if (e.preventDefault(),
                        this.updateTabbables(),
                        this._relatedTarget === this._lastTabbableElement || null === this._relatedTarget)
                        return this._firstTabbableElement.focus(),
                            void (this._relatedTarget = this._firstTabbableElement);
                    if (this._relatedTarget === this._firstTabbableElement && this._lastTabbableElement)
                        return this._lastTabbableElement.focus(),
                            void (this._relatedTarget = this._lastTabbableElement)
                }
            }
            ,
            o.destroy = function () {
                this.stop(),
                    this.el = null,
                    this._tabbables = null,
                    this._firstTabbableElement = null,
                    this._lastTabbableElement = null,
                    this._relatedTarget = null,
                    this._handleOnFocus = null
            }
            ,
            e.exports = a
    },
    "2439ebf272610f59b73f": function (e, t, s) {
        "use strict";
        const i = s("2707f26095aabb5618ec")
            , r = new (s("d6a5a2f53980230fe9aa"));
        class n {
            constructor(e) {
                this.group = e,
                    this.data = {
                        target: null,
                        anchors: null,
                        metrics: this.group.metrics
                    }
            }
            parseArray(e, t) {
                return [this.parseExpression(e, t[0]), this.parseExpression(e, t[1])]
            }
            parseExpression(e, t) {
                if (null == t)
                    return null;
                if ("number" == typeof t)
                    return t;
                if ("string" != typeof t)
                    throw `Expression must be a string, received ${typeof t}: ${t}`;
                return this.data.target = e.controller.element,
                    this.data.anchors = e.anchors,
                    this.data.keyframe = e.keyframe,
                    this.group.anim.plugins.parser.reduce(((s, i) => s || i.parseExpression.call(this, e, t)), null) || n._parse(t, this.data)
            }
            parseTimeValue(e, t) {
                if ("number" == typeof t)
                    return t;
                let s = this.group.expressionParser.parseExpression(e, t);
                return this.group.convertScrollPositionToTValue(s)
            }
            destroy() {
                this.group = null
            }
            static parse(e, t) {
                return (t = t || {}) && (r.clear(),
                    t.target && r.add(t.target),
                    t.anchors && t.anchors.forEach((e => r.add(e)))),
                    t.metrics = r,
                    n._parse(e, t)
            }
            static _parse(e, t) {
                return i.Parse(e).execute(t)
            }
        }
        n.programs = i.programs,
            "undefined" != typeof window && (window.ExpressionParser = n),
            e.exports = n
    },
    "2707f26095aabb5618ec": function (e, t, s) {
        "use strict";
        const i = s("989c00b8245eaf938b3f")
            , r = s("9f16083eefb91be55d49")
            , n = s("d96e6e5c9ee0a7b049a0")
            , a = {}
            , o = {
                smoothstep: (e, t, s) => (s = o.clamp((s - e) / (t - e), 0, 1)) * s * (3 - 2 * s),
                deg: e => 180 * e / Math.PI,
                rad: e => e * Math.PI / 180,
                random: (e, t) => Math.random() * (t - e) + e,
                atan: Math.atan2
            };
        Object.getOwnPropertyNames(Math).forEach((e => o[e] ? null : o[e.toLowerCase()] = Math[e])),
            Object.getOwnPropertyNames(r).forEach((e => o[e] ? null : o[e.toLowerCase()] = r[e])),
            Object.getOwnPropertyNames(n).forEach((e => o[e] = n[e]));
        let h = null;
        const l = "a"
            , c = "ALPHA"
            , u = "("
            , d = ")"
            , m = "PLUS"
            , f = "MINUS"
            , p = "MUL"
            , b = "DIV"
            , _ = "INTEGER_CONST"
            , g = "FLOAT_CONST"
            , E = ","
            , y = "EOF"
            , v = {
                NUMBERS: /\d|\d\.\d/,
                DIGIT: /\d/,
                OPERATOR: /[-+*/]/,
                PAREN: /[()]/,
                WHITE_SPACE: /\s/,
                ALPHA: /[a-zA-Z]|%/,
                ALPHANUMERIC: /[a-zA-Z0-9]/,
                OBJECT_UNIT: /^(t|l|b|r|%w|%h|%|h|w)$/,
                GLOBAL_METRICS_UNIT: /^(px|vh|vw)$/,
                ANY_UNIT: /^(t|l|b|r|%w|%h|%|h|w|px|vh|vw|rad|deg)$/,
                MATH_FUNCTION: new RegExp(`\\b(${Object.keys(o).join("|")})\\b`, "i")
            }
            , I = function (e, t, s, i = "") {
                let r = t.slice(Math.max(s, 0), Math.min(t.length, s + 3))
                    , n = new Error(`Expression Error. ${e} in expression "${t}", near "${r}"`);
                throw console.error(n.message, h ? h.keyframe || h.target : ""),
                n
            }
            , x = {
                round: 1,
                clamp: 3,
                lerp: 3,
                random: 2,
                atan: 2,
                floor: 1,
                ceil: 1,
                abs: 1,
                cos: 1,
                sin: 1,
                smoothstep: 3,
                rad: 1,
                deg: 1,
                pow: 2,
                calc: 1
            };
        class w {
            constructor(e, t) {
                this.type = e,
                    this.value = t
            }
        }
        w.ONE = new w("100", 100),
            w.EOF = new w(y, null);
        class T {
            constructor(e) {
                this.type = e
            }
        }
        class A extends T {
            constructor(e, t) {
                super("UnaryOp"),
                    this.token = this.op = e,
                    this.expr = t
            }
        }
        class C extends T {
            constructor(e, t, s) {
                super("BinOp"),
                    this.left = e,
                    this.op = t,
                    this.right = s
            }
        }
        class S extends T {
            constructor(e, t) {
                if (super("MathOp"),
                    this.op = e,
                    this.list = t,
                    x[e.value] && t.length !== x[e.value])
                    throw new Error(`Incorrect number of arguments for '${e.value}'. Received ${t.length}, expected ${x[e.value]}`)
            }
        }
        class O extends T {
            constructor(e) {
                super("Num"),
                    this.token = e,
                    this.value = e.value
            }
        }
        class P extends T {
            constructor(e, t, s) {
                super("RefValue"),
                    this.num = e,
                    this.ref = t,
                    this.unit = s
            }
        }
        class R extends T {
            constructor(e, t) {
                super("CSSValue"),
                    this.ref = e,
                    this.propertyName = t
            }
        }
        class M extends T {
            constructor(e, t) {
                super("PropValue"),
                    this.ref = e,
                    this.propertyName = t
            }
        }
        class D {
            constructor(e) {
                let t;
                for (this.text = e,
                    this.pos = 0,
                    this.char = this.text[this.pos],
                    this.tokens = []; (t = this.getNextToken()) && t !== w.EOF;)
                    this.tokens.push(t);
                this.tokens.push(t)
            }
            advance() {
                this.char = this.text[++this.pos]
            }
            skipWhiteSpace() {
                for (; null != this.char && v.WHITE_SPACE.test(this.char);)
                    this.advance()
            }
            name() {
                let e = "";
                for (; null != this.char && v.ALPHA.test(this.char);)
                    e += this.char,
                        this.advance();
                return new w(c, e)
            }
            number() {
                let e = "";
                for ("." === this.char && (e += this.char,
                    this.advance()); null != this.char && v.DIGIT.test(this.char);)
                    e += this.char,
                        this.advance();
                if (null != this.char && "." === this.char)
                    for (e.includes(".") && I("Number appears to contain 2 decimal points", this.text, this.pos),
                        e += this.char,
                        this.advance(); null != this.char && v.DIGIT.test(this.char);)
                        e += this.char,
                            this.advance();
                return "." === e && I("Attempted to parse a number, but found only a decimal point", this.text, this.pos),
                    e.includes(".") ? new w(g, parseFloat(e)) : new w(_, parseInt(e))
            }
            getNextToken() {
                for (; null != this.char;)
                    if (v.WHITE_SPACE.test(this.char))
                        this.skipWhiteSpace();
                    else {
                        if ("." === this.char || v.DIGIT.test(this.char))
                            return this.number();
                        if ("," === this.char)
                            return this.advance(),
                                new w(E, ",");
                        if (v.OPERATOR.test(this.char)) {
                            let e = ""
                                , t = this.char;
                            switch (t) {
                                case "+":
                                    e = m;
                                    break;
                                case "-":
                                    e = f;
                                    break;
                                case "*":
                                    e = p;
                                    break;
                                case "/":
                                    e = b
                            }
                            return this.advance(),
                                new w(e, t)
                        }
                        if (v.PAREN.test(this.char)) {
                            let e = ""
                                , t = this.char;
                            switch (t) {
                                case "(":
                                    e = u;
                                    break;
                                case ")":
                                    e = d
                            }
                            return this.advance(),
                                new w(e, t)
                        }
                        if (v.ALPHA.test(this.char))
                            return this.name();
                        I(`Unexpected character "${this.char}"`, this.text, this.pos)
                    }
                return w.EOF
            }
        }
        class N {
            constructor(e) {
                this.lexer = e,
                    this.pos = 0
            }
            get currentToken() {
                return this.lexer.tokens[this.pos]
            }
            error(e, t = "") {
                I(e, t, this.lexer.text, this.pos)
            }
            consume(e) {
                let t = this.currentToken;
                return t.type === e ? this.pos += 1 : this.error(`Invalid token ${this.currentToken.value}, expected ${e}`),
                    t
            }
            consumeList(e) {
                e.includes(this.currentToken) ? this.pos += 1 : this.error(`Invalid token ${this.currentToken.value}, expected ${tokenType}`)
            }
            expr() {
                let e = this.term();
                for (; this.currentToken.type === m || this.currentToken.type === f;) {
                    const t = this.currentToken;
                    switch (t.value) {
                        case "+":
                            this.consume(m);
                            break;
                        case "-":
                            this.consume(f)
                    }
                    e = new C(e, t, this.term())
                }
                return e
            }
            term() {
                let e = this.factor();
                for (; this.currentToken.type === p || this.currentToken.type === b;) {
                    const t = this.currentToken;
                    switch (t.value) {
                        case "*":
                            this.consume(p);
                            break;
                        case "/":
                            this.consume(b)
                    }
                    e = new C(e, t, this.factor())
                }
                return e
            }
            factor() {
                if (this.currentToken.type === m)
                    return new A(this.consume(m), this.factor());
                if (this.currentToken.type === f)
                    return new A(this.consume(f), this.factor());
                if (this.currentToken.type === _ || this.currentToken.type === g) {
                    let e = new O(this.currentToken);
                    if (this.pos += 1,
                        v.OPERATOR.test(this.currentToken.value) || this.currentToken.type === d || this.currentToken.type === E || this.currentToken.type === y)
                        return e;
                    if (this.currentToken.type === c && this.currentToken.value === l)
                        return this.consume(c),
                            new P(e, this.anchorIndex(), this.unit(v.ANY_UNIT));
                    if (this.currentToken.type === c)
                        return "%a" === this.currentToken.value && this.error("%a is invalid, try removing the %"),
                            new P(e, null, this.unit());
                    this.error("Expected a scaling unit type", "Such as 'h' / 'w'")
                } else {
                    if (v.OBJECT_UNIT.test(this.currentToken.value))
                        return new P(new O(w.ONE), null, this.unit());
                    if (this.currentToken.value === l) {
                        this.consume(c);
                        const e = this.anchorIndex();
                        if (v.OBJECT_UNIT.test(this.currentToken.value))
                            return new P(new O(w.ONE), e, this.unit())
                    } else if (this.currentToken.type === c) {
                        if ("calc" === this.currentToken.value)
                            return this.consume(c),
                                this.expr();
                        if ("css" === this.currentToken.value || "var" === this.currentToken.value || "prop" === this.currentToken.value) {
                            const e = "prop" !== this.currentToken.value ? R : M;
                            this.consume(c),
                                this.consume(u);
                            const t = this.propertyName();
                            let s = null;
                            return this.currentToken.type === E && (this.consume(E),
                                this.consume(c),
                                s = this.anchorIndex()),
                                this.consume(d),
                                new e(s, t)
                        }
                        if (v.MATH_FUNCTION.test(this.currentToken.value)) {
                            const e = this.currentToken.value
                                , t = e.toLowerCase();
                            if ("number" == typeof o[t])
                                return this.consume(c),
                                    new O(new w(c, o[t]));
                            const s = w[e] || new w(e, e)
                                , i = [];
                            this.consume(c),
                                this.consume(u);
                            let r = null;
                            do {
                                this.currentToken.value === E && this.consume(E),
                                    r = this.expr(),
                                    i.push(r)
                            } while (this.currentToken.value === E);
                            return this.consume(d),
                                new S(s, i)
                        }
                    } else if (this.currentToken.type === u) {
                        this.consume(u);
                        let e = this.expr();
                        return this.consume(d),
                            e
                    }
                }
                this.error(`Unexpected token ${this.currentToken.value}`)
            }
            propertyName() {
                let e = "";
                for (; this.currentToken.type === c || this.currentToken.type === f;)
                    e += this.currentToken.value,
                        this.pos += 1;
                return e
            }
            unit(e = v.ANY_UNIT) {
                const t = this.currentToken;
                if (t.type === c && e.test(t.value))
                    return this.consume(c),
                        new w(c, t.value = t.value.replace(/%(h|w)/, "$1").replace("%", "h"));
                this.error("Expected unit type")
            }
            anchorIndex() {
                const e = this.currentToken;
                if (e.type === _)
                    return this.consume(_),
                        new O(e);
                this.error("Invalid anchor reference", ". Should be something like a0, a1, a2")
            }
            parse() {
                const e = this.expr();
                return this.currentToken !== w.EOF && this.error(`Unexpected token ${this.currentToken.value}`),
                    e
            }
        }
        class k {
            constructor(e) {
                this.parser = e,
                    this.root = e.parse()
            }
            visit(e) {
                let t = this[e.type];
                if (!t)
                    throw new Error(`No visit method named, ${t}`);
                return t.call(this, e)
            }
            BinOp(e) {
                switch (e.op.type) {
                    case m:
                        return this.visit(e.left) + this.visit(e.right);
                    case f:
                        return this.visit(e.left) - this.visit(e.right);
                    case p:
                        return this.visit(e.left) * this.visit(e.right);
                    case b:
                        return this.visit(e.left) / this.visit(e.right)
                }
            }
            RefValue(e) {
                let t = this.unwrapReference(e)
                    , s = e.unit.value
                    , r = e.num.value;
                const n = h.metrics.get(t);
                switch (s) {
                    case "h":
                        return .01 * r * n.height;
                    case "t":
                        return .01 * r * n.top;
                    case "vh":
                        return .01 * r * i.pageMetrics.windowHeight;
                    case "vw":
                        return .01 * r * i.pageMetrics.windowWidth;
                    case "px":
                    case "deg":
                        return r;
                    case "w":
                        return .01 * r * n.width;
                    case "b":
                        return .01 * r * n.bottom;
                    case "l":
                        return .01 * r * n.left;
                    case "r":
                        return .01 * r * n.right;
                    case "rad":
                        return 180 * r / Math.PI
                }
            }
            PropValue(e) {
                return (null === e.ref ? h.target : h.anchors[e.ref.value])[e.propertyName]
            }
            CSSValue(e) {
                let t = this.unwrapReference(e);
                const s = getComputedStyle(t).getPropertyValue(e.propertyName);
                return "" === s ? 0 : k.Parse(s).execute(h)
            }
            Num(e) {
                return e.value
            }
            UnaryOp(e) {
                return e.op.type === m ? +this.visit(e.expr) : e.op.type === f ? -this.visit(e.expr) : void 0
            }
            MathOp(e) {
                let t = e.list.map((e => this.visit(e)));
                return o[e.op.value].apply(null, t)
            }
            unwrapReference(e) {
                return null === e.ref ? h.target : (e.ref.value >= h.anchors.length && console.error(`Not enough anchors supplied for expression ${this.parser.lexer.text}`, h.target),
                    h.anchors[e.ref.value])
            }
            execute(e) {
                return h = e,
                    this.visit(this.root)
            }
            static Parse(e) {
                return a[e] || (a[e] = new k(new N(new D(e))))
            }
        }
        k.programs = a,
            e.exports = k
    },
    "290187186229f5a261f1": function (e, t, s) {
        "use strict";
        function i() {
            this._events = {}
        }
        var r = i.prototype;
        r.on = function (e, t) {
            this._events[e] = this._events[e] || [],
                this._events[e].unshift(t)
        }
            ,
            r.once = function (e, t) {
                var s = this;
                this.on(e, (function i(r) {
                    s.off(e, i),
                        void 0 !== r ? t(r) : t()
                }
                ))
            }
            ,
            r.off = function (e, t) {
                if (this.has(e)) {
                    if (1 === arguments.length)
                        return this._events[e] = null,
                            void delete this._events[e];
                    var s = this._events[e].indexOf(t);
                    -1 !== s && this._events[e].splice(s, 1)
                }
            }
            ,
            r.trigger = function (e, t) {
                if (this.has(e))
                    for (var s = this._events[e].length - 1; s >= 0; s--)
                        void 0 !== t ? this._events[e][s](t) : this._events[e][s]()
            }
            ,
            r.has = function (e) {
                return e in this._events != !1 && 0 !== this._events[e].length
            }
            ,
            r.destroy = function () {
                for (var e in this._events)
                    this._events[e] = null;
                this._events = null
            }
            ,
            e.exports = i
    },
    "296c308a40840205b1b5": function (e, t, s) {
        "use strict";
        const i = s("560dbdf6128482b8ed1e")
            , r = s("989c00b8245eaf938b3f")
            , n = s("100c9fff68a57610a178")
            , a = s("15c893bd59a646709848")
            , o = s("e14a2dca4d4e530ff166")
            , h = s("048cb669e0708ebf9629")
            , l = s("1926bb56144d23a496ef")
            , c = s("2edd3aca080cc084490d")
            , u = s("aab28004b466a1070d73")
            , d = {};
        "undefined" != typeof window && (d.update = s("b1b54fda55d55b085a91"),
            d.cancelUpdate = s("b46715e63faabef25d39"),
            d.external = s("c0b82ca4b04f1c978dd2"),
            d.draw = s("79e704c653d520f6b44b"));
        let m = null;
        class f extends i {
            constructor() {
                if (super(),
                    m)
                    throw "You cannot create multiple AnimSystems. You probably want to create multiple groups instead. You can have unlimited groups on a page";
                m = this,
                    this.groups = [],
                    this.scrollSystems = [],
                    this.timeSystems = [],
                    this.tweenGroup = null,
                    this._forceUpdateRAFId = -1,
                    this.initialized = !1,
                    this.model = r,
                    this.plugins = {
                        keyframe: [],
                        parser: []
                    },
                    this.version = u.version,
                    this._resolveReady = () => { }
                    ,
                    this.ready = new Promise((e => this._resolveReady = e)),
                    this.onScroll = this.onScroll.bind(this),
                    this.onResizedDebounced = this.onResizedDebounced.bind(this),
                    this.onResizeImmediate = this.onResizeImmediate.bind(this)
            }
            initialize() {
                return this.initialized || "undefined" == typeof window || (this.initialized = !0,
                    this.timeSystems = [],
                    this.scrollSystems = [],
                    this.groups = [],
                    this.setupEvents(),
                    this.initializeResizeFilter(),
                    this.initializeModel(),
                    this.createDOMGroups(),
                    this.createDOMKeyframes(),
                    this.tweenGroup = new c(null, this),
                    this.groups.unshift(this.tweenGroup),
                    this._resolveReady()),
                    this.ready
            }
            use(e, t) {
                e.install(this, t)
            }
            remove() {
                return this.initialized ? Promise.all(this.groups.map((e => e.remove()))).then((() => {
                    this.groups = null,
                        this.scrollSystems = null,
                        this.timeSystems = null,
                        window.clearTimeout(r.RESIZE_TIMEOUT),
                        window.removeEventListener("scroll", this.onScroll),
                        window.removeEventListener("resize", this.onResizeImmediate),
                        this._events = {},
                        this.initialized = !1,
                        this.ready = new Promise((e => this._resolveReady = e))
                }
                )) : (this.ready = new Promise((e => this._resolveReady = e)),
                    Promise.resolve())
            }
            destroy() {
                return this.remove()
            }
            createTimeGroup(e, t) {
                e instanceof HTMLElement || (e = (t = e || {}).el);
                let s = new l(e, this);
                return t && t.name && (s.name = t.name),
                    this.groups.push(s),
                    this.timeSystems.push(s),
                    this.trigger(r.EVENTS.ON_GROUP_CREATED, s),
                    s
            }
            createScrollGroup(e, t) {
                if (!e)
                    throw "AnimSystem scroll based groups must supply an HTMLElement";
                let s = new h(e, this);
                return (t = t || {}).name && (s.name = t.name),
                    t.getPosition && t.getMaxPosition && (s.getPosition = t.getPosition,
                        s.createViewableRange = () => ({
                            a: 0,
                            d: t.getMaxPosition()
                        })),
                    s.getPosition = t.getPosition || s.getPosition,
                    s.getPosition = t.getPosition || s.getPosition,
                    this.groups.push(s),
                    this.scrollSystems.push(s),
                    this.trigger(r.EVENTS.ON_GROUP_CREATED, s),
                    s
            }
            removeGroup(e) {
                return e.destroyed || e.anim !== this ? Promise.resolve() : Promise.all(e.keyframeControllers.map((t => e.removeKeyframeController(t)))).then((() => {
                    let t = this.groups.indexOf(e);
                    -1 !== t && this.groups.splice(t, 1),
                        t = this.scrollSystems.indexOf(e),
                        -1 !== t && this.scrollSystems.splice(t, 1),
                        t = this.timeSystems.indexOf(e),
                        -1 !== t && this.timeSystems.splice(t, 1),
                        e.destroyed || e.destroy()
                }
                ))
            }
            createDOMGroups() {
                document.body.setAttribute("data-anim-scroll-group", "body"),
                    document.querySelectorAll("[data-anim-scroll-group]").forEach((e => this.createScrollGroup(e))),
                    document.querySelectorAll("[data-anim-time-group]").forEach((e => this.createTimeGroup(e))),
                    this.trigger(r.EVENTS.ON_DOM_GROUPS_CREATED, this.groups)
            }
            createDOMKeyframes() {
                let e = [];
                ["data-anim-keyframe", n.DATA_ATTRIBUTE, a.DATA_ATTRIBUTE, o.DATA_ATTRIBUTE].forEach((function (t) {
                    for (let s = 0; s < 12; s++)
                        e.push(t + (0 === s ? "" : "-" + (s - 1)))
                }
                ));
                for (let t = 0; t < e.length; t++) {
                    let s = e[t]
                        , i = document.querySelectorAll("[" + s + "]");
                    for (let e = 0; e < i.length; e++) {
                        const t = i[e]
                            , r = JSON.parse(t.getAttribute(s));
                        this.addKeyframe(t, r)
                    }
                }
                d.update((() => {
                    null !== this.groups && (this.groups.forEach((e => e.onKeyframesDirty({
                        silent: !0
                    }))),
                        this.groups.forEach((e => e.trigger(r.EVENTS.ON_DOM_KEYFRAMES_CREATED, e))),
                        this.trigger(r.EVENTS.ON_DOM_KEYFRAMES_CREATED, this),
                        this.groups.forEach((e => {
                            e.forceUpdate({
                                waitForNextUpdate: !1,
                                silent: !0
                            }),
                                e.reconcile()
                        }
                        )),
                        this.onScroll())
                }
                ), !0)
            }
            initializeResizeFilter() {
                if (r.cssDimensionsTracker)
                    return;
                const e = document.querySelector(".cssDimensionsTracker") || document.createElement("div");
                e.setAttribute("cssDimensionsTracker", "true"),
                    e.style.position = "fixed",
                    e.style.top = "0",
                    e.style.width = "100%",
                    e.style.height = "100vh",
                    e.style.pointerEvents = "none",
                    e.style.visibility = "hidden",
                    e.style.zIndex = "-1",
                    document.documentElement.appendChild(e),
                    r.cssDimensionsTracker = e
            }
            initializeModel() {
                r.pageMetrics.windowHeight = r.cssDimensionsTracker.clientHeight,
                    r.pageMetrics.windowWidth = r.cssDimensionsTracker.clientWidth,
                    r.pageMetrics.scrollY = window.scrollY || window.pageYOffset,
                    r.pageMetrics.scrollX = window.scrollX || window.pageXOffset,
                    r.pageMetrics.breakpoint = r.getBreakpoint();
                let e = document.documentElement.getBoundingClientRect();
                r.pageMetrics.documentOffsetX = e.left + r.pageMetrics.scrollX,
                    r.pageMetrics.documentOffsetY = e.top + r.pageMetrics.scrollY
            }
            setupEvents() {
                window.removeEventListener("scroll", this.onScroll),
                    window.addEventListener("scroll", this.onScroll),
                    window.removeEventListener("resize", this.onResizeImmediate),
                    window.addEventListener("resize", this.onResizeImmediate)
            }
            onScroll() {
                r.pageMetrics.scrollY = window.scrollY || window.pageYOffset,
                    r.pageMetrics.scrollX = window.scrollX || window.pageXOffset;
                for (let e = 0, t = this.scrollSystems.length; e < t; e++)
                    this.scrollSystems[e].updateTimeline();
                this.trigger(r.PageEvents.ON_SCROLL, r.pageMetrics)
            }
            onResizeImmediate() {
                let e = r.cssDimensionsTracker.clientWidth
                    , t = r.cssDimensionsTracker.clientHeight;
                if (e === r.pageMetrics.windowWidth && t === r.pageMetrics.windowHeight)
                    return;
                r.pageMetrics.windowWidth = e,
                    r.pageMetrics.windowHeight = t,
                    r.pageMetrics.scrollY = window.scrollY || window.pageYOffset,
                    r.pageMetrics.scrollX = window.scrollX || window.pageXOffset;
                let s = document.documentElement.getBoundingClientRect();
                r.pageMetrics.documentOffsetX = s.left + r.pageMetrics.scrollX,
                    r.pageMetrics.documentOffsetY = s.top + r.pageMetrics.scrollY,
                    window.clearTimeout(r.RESIZE_TIMEOUT),
                    r.RESIZE_TIMEOUT = window.setTimeout(this.onResizedDebounced, 250),
                    this.trigger(r.PageEvents.ON_RESIZE_IMMEDIATE, r.pageMetrics)
            }
            onResizedDebounced() {
                d.update((() => {
                    let e = r.pageMetrics.breakpoint
                        , t = r.getBreakpoint();
                    if (t !== e) {
                        r.pageMetrics.previousBreakpoint = e,
                            r.pageMetrics.breakpoint = t;
                        for (let e = 0, t = this.groups.length; e < t; e++)
                            this.groups[e]._onBreakpointChange();
                        this.trigger(r.PageEvents.ON_BREAKPOINT_CHANGE, r.pageMetrics)
                    }
                    for (let e = 0, t = this.groups.length; e < t; e++)
                        this.groups[e].forceUpdate({
                            waitForNextUpdate: !1
                        });
                    this.trigger(r.PageEvents.ON_RESIZE_DEBOUNCED, r.pageMetrics)
                }
                ), !0)
            }
            forceUpdate({ waitForNextUpdate: e = !0, silent: t = !1 } = {}) {
                -1 !== this._forceUpdateRAFId && d.cancelUpdate(this._forceUpdateRAFId);
                let s = () => {
                    for (let e = 0, s = this.groups.length; e < s; e++) {
                        this.groups[e].forceUpdate({
                            waitForNextUpdate: !1,
                            silent: t
                        })
                    }
                    return -1
                }
                    ;
                this._forceUpdateRAFId = e ? d.update(s, !0) : s()
            }
            addKeyframe(e, t) {
                let s = this.getGroupForTarget(e);
                return s = s || this.getGroupForTarget(document.body),
                    s.addKeyframe(e, t)
            }
            addEvent(e, t) {
                let s = this.getGroupForTarget(e);
                return s = s || this.getGroupForTarget(document.body),
                    s.addEvent(e, t)
            }
            getTimeGroupForTarget(e) {
                return this._getGroupForTarget(e, (e => e instanceof l))
            }
            getScrollGroupForTarget(e) {
                return this._getGroupForTarget(e, (e => !(e instanceof l)))
            }
            getGroupForTarget(e) {
                return this._getGroupForTarget(e, (() => !0))
            }
            getGroupByName(e) {
                return this.groups.find((t => t.name === e))
            }
            _getGroupForTarget(e, t) {
                if (e._animInfo && e._animInfo.group && t(e._animInfo.group))
                    return e._animInfo.group;
                let s = e;
                for (; s;) {
                    if (s._animInfo && s._animInfo.isGroup && t(s._animInfo.group))
                        return s._animInfo.group;
                    s = s.parentElement
                }
            }
            getControllerForTarget(e) {
                return e._animInfo && e._animInfo.controller ? e._animInfo.controller : null
            }
            addTween(e, t) {
                return this.tweenGroup.addKeyframe(e, t)
            }
        }
        e.exports = "undefined" == typeof window ? new f : window.AC.SharedInstance.share("AnimSystem", u.major, f),
            e.exports.default = e.exports
    },
    "2e9f872243012d76d055": function (e, t, s) {
        "use strict";
        var i = s("68938e58d748d4e25763")
            , r = function (e) {
                i.call(this, e)
            };
        (r.prototype = Object.create(i.prototype))._subscribe = function () {
            return this.executor.subscribe(this, !0)
        }
            ,
            e.exports = r
    },
    "2edd3aca080cc084490d": function (e, t, s) {
        "use strict";
        const i = s("048cb669e0708ebf9629")
            , r = (s("ce0741ce214e86f46f2f"),
                s("9f16083eefb91be55d49"));
        let n = 0;
        const a = {};
        "undefined" != typeof window && (a.create = s("68938e58d748d4e25763"));
        e.exports = class extends i {
            constructor(e, t) {
                e || ((e = document.createElement("div")).className = "TweenGroup-" + n++),
                    super(e, t),
                    this.name = "Tweens",
                    this.keyframes = [],
                    this._isPaused = !1,
                    this.now = performance.now()
            }
            finalizeInit() {
                this.onTimeEmitterUpdate = this.onTimeEmitterUpdate.bind(this),
                    this.removeExpiredKeyframeControllers = this.removeExpiredKeyframeControllers.bind(this),
                    super.finalizeInit()
            }
            destroy() {
                this._timeEmitter.destroy(),
                    this._timeEmitter = null,
                    this._keyframes = [],
                    super.destroy()
            }
            setupRAFEmitter(e) {
                this.now = performance.now(),
                    this._timeEmitter = new a.create,
                    this._timeEmitter.on("update", this.onTimeEmitterUpdate),
                    this._timeEmitter.run(),
                    super.setupRAFEmitter(e)
            }
            addKeyframe(e, t) {
                if (void 0 !== t.start || void 0 !== t.end)
                    throw Error("Tweens do not have a start or end, they can only have a duration. Consider using a TimeGroup instead");
                if ("number" != typeof t.duration)
                    throw Error("Tween options.duration is undefined, or is not a number");
                let s, i;
                t.start = (t.delay || 0) + this.position.localUnclamped,
                    t.end = t.start + t.duration,
                    t.preserveState = !0,
                    t.snapAtCreation = !0,
                    e._animInfo && (s = e._animInfo.group,
                        i = e._animInfo.controller);
                let r = super.addKeyframe(e, t);
                return e._animInfo.group = s,
                    e._animInfo.controller = i,
                    [["onStart", "once"], ["onDraw", "on"]].forEach((([e, s]) => {
                        if (!t[e])
                            return;
                        let i = t[e];
                        t[e] = r.controller[s]("draw", (e => {
                            r.markedForRemoval || (e.keyframe = r,
                                i(e),
                                e.keyframe = null)
                        }
                        ))
                    }
                    )),
                    this.removeOverlappingProps(r),
                    this.keyframes.push(r),
                    this._timeEmitter.willRun() || (this.now = performance.now(),
                        this._timeEmitter.run()),
                    r
            }
            removeOverlappingProps(e) {
                if (e.controller._allKeyframes.length <= 1)
                    return;
                let t = Object.keys(e.animValues)
                    , s = e.controller;
                for (let i = 0, r = s._allKeyframes.length; i < r; i++) {
                    const r = s._allKeyframes[i];
                    if (r === e)
                        continue;
                    if (r.markedForRemoval)
                        continue;
                    let n = Object.keys(r.animValues)
                        , a = n.filter((e => t.includes(e)));
                    a.length !== n.length ? a.forEach((e => delete r.animValues[e])) : (r.markedForRemoval = !0,
                        r.jsonProps.onDraw && r.controller.off("draw", r.jsonProps.onDraw))
                }
            }
            onTimeEmitterUpdate(e) {
                if (this._isPaused || 0 === this.keyframeControllers.length)
                    return;
                let t = performance.now()
                    , s = (t - this.now) / 1e3;
                this.now = t;
                let i = this.position.local + s;
                this.position.local = this.position.localUnclamped = i,
                    this.onTimeUpdate()
            }
            onTimeUpdate() {
                for (let e = 0, t = this.keyframes.length; e < t; e++)
                    this.keyframes[e].markedForRemoval || this.keyframes[e].updateLocalProgress(this.position.localUnclamped);
                this.requestDOMChange(),
                    this._timeEmitter.run(),
                    null !== this.gui && this.gui.onScrollUpdate(this.position)
            }
            onDOMRead() {
                if (this.keyframesDirty && this.onKeyframesDirty(),
                    0 !== this.keyframes.length)
                    for (let e = 0, t = this.keyframes.length; e < t; e++) {
                        this.keyframes[e].controller.needsWrite = !0;
                        for (let t in this.keyframes[e].animValues)
                            this.keyframes[e].onDOMRead(t)
                    }
            }
            onDOMWrite() {
                super.onDOMWrite(),
                    this.removeExpiredKeyframes()
            }
            removeExpiredKeyframes() {
                let e = this.keyframes.length
                    , t = e;
                for (; e--;) {
                    let t = this.keyframes[e];
                    t.destroyed ? this.keyframes.splice(e, 1) : (t.markedForRemoval && (t.jsonProps.onComplete && 1 === t.localT && (t.controller.eventObject.keyframe = t,
                        t.jsonProps.onComplete(t.controller.eventObject),
                        t.jsonProps.onComplete = null),
                        null !== this.gui && this.gui.isDraggingPlayhead || (t.remove(),
                            this.keyframes.splice(e, 1)),
                        t.jsonProps.onStart && t.controller.off("draw", t.jsonProps.onStart),
                        t.jsonProps.onDraw && t.controller.off("draw", t.jsonProps.onDraw)),
                        1 === t.localT && (t.markedForRemoval = !0))
                }
                this.keyframes.length === t && 0 !== this.keyframes.length || this._timeEmitter.executor.eventEmitter.once("after:draw", this.removeExpiredKeyframeControllers)
            }
            removeExpiredKeyframeControllers() {
                for (let e = 0, t = this.keyframeControllers.length; e < t; e++) {
                    let t = !0
                        , s = this.keyframeControllers[e];
                    for (let e = 0, i = s._allKeyframes.length; e < i; e++)
                        if (!s._allKeyframes[e].destroyed) {
                            t = !1;
                            break
                        }
                    t && s.remove()
                }
            }
            updateBounds() {
                this.boundsMin = Math.min(...this.keyframes.map((e => e.start))),
                    this.boundsMax = Math.max(...this.keyframes.map((e => e.end)))
            }
            play() {
                this.isEnabled = !0,
                    this._isPaused = !1,
                    this.now = performance.now(),
                    this._timeEmitter.run()
            }
            pause() {
                this._isPaused = !0
            }
            paused() {
                return this._isPaused
            }
            time(e) {
                if (void 0 === e)
                    return this.position.local;
                this.position.local = this.position.localUnclamped = r.clamp(e, this.boundsMin, this.boundsMax),
                    this.onTimeUpdate()
            }
            performTimelineDispatch() { }
            hasDuration() {
                return !0
            }
            getPosition() {
                return this.position.local
            }
            updateProgress(e) { }
            get duration() {
                return this.boundsMax
            }
        }
    },
    "3559a6f979bcb710e7fc": function (e, t, s) {
        "use strict";
        var i = s("512c98a4a2ff451f5315")
            , r = 0
            , n = ["button", "checkbox", "listbox", "option", "menuitem", "menuitemradio", "menuitemcheckbox", "tab"]
            , a = s("0adaaac5fc08b6c14cfa")
            , o = function () {
                this._elements = {},
                    this._callbacks = {},
                    this._bindEvents(),
                    this._proxies = {},
                    this._setup()
            }
            , h = o.prototype;
        h._bindEvents = function () {
            this._handleKeydown = this._handleKeydown.bind(this),
                this._handleHover = this._handleHover.bind(this)
        }
            ,
            h._setup = function () {
                this._addProxy("click", this._clickProxy),
                    this._addProxy("hover", this._hoverProxy)
            }
            ,
            h._addProxy = function (e, t) {
                this._proxies[e] = this._proxies[e] || [],
                    this._proxies[e].push(t)
            }
            ,
            h._removeProxy = function (e, t) {
                if (this._proxies[e]) {
                    var s = this._proxies[e].indexOf(t);
                    s > -1 && this._proxies[e].splice(s, 1),
                        0 === this._proxies[e].length && delete this._proxies[e]
                }
            }
            ,
            h.addEventListener = function (e, t, s) {
                this._proxies[t] && (this._proxies[t].forEach(function (i) {
                    i.call(this, e, t, s)
                }
                    .bind(this)),
                    e.addEventListener(t, s))
            }
            ,
            h.removeEventListener = function (e, t, s) {
                this._proxies[t] && (this._proxies[t].forEach(function (i) {
                    i.call(this, e, t, s, !0)
                }
                    .bind(this)),
                    e.removeEventListener(t, s))
            }
            ,
            h._clickProxy = function (e, t, s, i) {
                var r = e.getAttribute("role");
                n.indexOf(r) < 0 && a("element's role is not set to any of the following " + n.join(", ")),
                    i ? (e.removeEventListener("keydown", this._handleKeydown),
                        this._removeCallback(e, t, s)) : (e.addEventListener("keydown", this._handleKeydown),
                            this._addCallback(e, t, s))
            }
            ,
            h._hoverProxy = function (e, t, s, i) {
                i ? (e.removeEventListener("focus", this._handleHover, !0),
                    e.removeEventListener("blur", this._handleHover, !0),
                    s && this._removeCallback(e, t, s)) : (e.addEventListener("focus", this._handleHover, !0),
                        e.addEventListener("blur", this._handleHover, !0),
                        s && this._addCallback(e, t, s))
            }
            ,
            h._handleKeydown = function (e) {
                if (e.ctrlKey || e.altKey || e.metaKey)
                    return !0;
                e.keyCode !== i.SPACEBAR && e.keyCode !== i.ENTER || this._executeCallback(e, "click")
            }
            ,
            h._handleHover = function (e) {
                "focus" === e.type ? e.currentTarget.classList.add("hover") : e.currentTarget.classList.remove("hover"),
                    this._executeCallback(e, "hover")
            }
            ,
            h._executeCallback = function (e, t) {
                var s = this._getCallbacksByElement(e.currentTarget, t);
                if (s)
                    for (var i = 0; i < s.length; i++)
                        s[i](e)
            }
            ,
            h._addCallback = function (e, t, s) {
                var i = this._getIDByElement(e) || this._generateId();
                this._elements[i] = e,
                    s instanceof Function && (this._callbacks[i] = this._callbacks[i] || {},
                        this._callbacks[i][t] = this._callbacks[i][t] || [],
                        this._callbacks[i][t].push(s))
            }
            ,
            h._removeCallback = function (e, t, s) {
                var i = this._getIDByElement(e)
                    , r = this._callbacks[i];
                if (r && r[t]) {
                    var n = r[t].indexOf(s);
                    r[t].splice(n, 1),
                        0 === r[t].length && (delete r[t],
                            this._isEmpty(r) && (delete this._callbacks[i],
                                delete this._elements[i]))
                }
            }
            ,
            h._getIDByElement = function (e) {
                for (var t in this._elements)
                    if (this._elements.hasOwnProperty(t) && this._elements[t] === e)
                        return t
            }
            ,
            h._getCallbacksByElement = function (e, t) {
                var s = this._getIDByElement(e);
                if (s)
                    return this._callbacks[s][t]
            }
            ,
            h._generateId = function () {
                return (++r).toString()
            }
            ,
            h._isEmpty = function (e) {
                for (var t in e)
                    if (e.hasOwnProperty(t))
                        return !1;
                return !0
            }
            ,
            e.exports = new o
    },
    "360f8d894a09bb6d5c53": function (e, t, s) {
        "use strict";
        e.exports = function (e, t, s) {
            let i;
            "string" != typeof s && (s = s.toString()),
                i = e instanceof NodeList ? e : [].concat(e),
                i.forEach((e => {
                    e.setAttribute(t, s)
                }
                ))
        }
    },
    "38ca14e30998a14e2d4b": function (e, t, s) {
        "use strict";
        console.warn('"setAttributes" is deprecated, please use "setAttributeForElements" instead.'),
            e.exports = s("360f8d894a09bb6d5c53")
    },
    "39aeb258553c81991b0a": function (e, t, s) {
        "use strict";
        e.exports = class {
            constructor(e, t, s, i, r = !1, n = void 0) {
                this.epsilon = parseFloat(t),
                    this.snapAtCreation = s,
                    this.initialValue = e,
                    this.target = e,
                    this.current = e,
                    this.previousValue = e,
                    this.isActive = !1,
                    this.key = i,
                    this.round = r,
                    this.suffix = n
            }
            update(e, t, s) {
                this.target = e[0] + t * (e[1] - e[0]),
                    this.previousValue = this.current,
                    this.current += (this.target - this.current) * s;
                let i = this.delta(this.current, this.target);
                return i < this.epsilon && (this.current = this.target,
                    i = 0),
                    i > this.epsilon || 0 === i && this.previousValue !== this.current
            }
            reconcile(e, t) {
                return this.initialValue = e[0],
                    this.update(e, t, 1)
            }
            needsUpdate() {
                return this.delta(this.current, this.target) > this.epsilon
            }
            delta(e, t) {
                return Math.abs(e - t)
            }
            calculateEpsilon(e, t) {
                if (e.epsilon)
                    return void (this.epsilon = e.epsilon);
                let s = this.delta(t[0], t[1])
                    , i = Math.min(.001 * s, this.epsilon, .05);
                this.epsilon = Math.max(i, .001)
            }
            set(e) {
                let t = this.current;
                this.round && (t = Math.round(t)),
                    this.suffix && (t += this.suffix),
                    e[this.key] = t
            }
            unset(e) { }
        }
    },
    "39fa8cadeaf33260c2c5": function (e, t, s) {
        "use strict";
        var i = s("878164ec4b17891e307d");
        class r extends i.PictureLazyLoading {
            constructor(e) {
                super(e)
            }
            _addKeyframesToImages() {
                this._pictures.forEach((e => {
                    if (e.hasAttribute("data-drawer-image"))
                        return;
                    e.__scrollGroup = this.AnimSystem.getScrollGroupForTarget(document.body),
                        this.AnimSystem.getScrollGroupForTarget(e) && (e.__scrollGroup = this.AnimSystem.getScrollGroupForTarget(e));
                    let t = this._defineKeyframeOptions(e);
                    e.__scrollGroup.addKeyframe(e, t).controller.once("PictureLazyLoading:enter", (() => {
                        this._imageIsInLoadRange(e)
                    }
                    ))
                }
                ))
            }
        }
        e.exports = r
    },
    "400af10f339f8153252b": function (e, t, s) {
        "use strict";
        var i = s("503cddff7fa7d3d89971")
            , r = function () {
                this.events = {}
            }
            , n = r.prototype;
        n.requestAnimationFrame = function (e) {
            return this.events[e] || (this.events[e] = new i(e)),
                this.events[e].requestAnimationFrame
        }
            ,
            n.cancelAnimationFrame = function (e) {
                return this.events[e] || (this.events[e] = new i(e)),
                    this.events[e].cancelAnimationFrame
            }
            ,
            e.exports = new r
    },
    "4269d288c5872aead05c": function (e, t, s) {
        "use strict";
        e.exports = class {
            constructor(e) {
                this.controller = e,
                    this.element = this.controller.element,
                    this.keyframe = null,
                    this.event = "",
                    this.tweenProps = this.controller.tweenProps
            }
        }
    },
    "42cde9762f2ca38d86d0": function (e, t, s) {
        "use strict";
        var i = !1
            , r = {};
        "undefined" != typeof window && (r = window || self);
        try {
            i = !!r.localStorage.getItem("f7c9180f-5c45-47b4-8de4-428015f096c0")
        } catch (e) { }
        e.exports = i
    },
    "46f963b8a5ded44fa936": function (e, t, s) {
        "use strict";
        e.exports = {
            EventEmitterMicro: s("290187186229f5a261f1")
        }
    },
    "485926845f0727397331": function (e, t, s) {
        "use strict";
        e.exports = {
            PICTURE_DATA_DOWNLOAD_AREA_KEYFRAME: "data-download-area-keyframe",
            PICTURE_DATA_LAZY: "data-lazy",
            PICTURE_DATA_EMPTY_SOURCE: "data-empty",
            PICTURE_DATA_LOADED: "data-picture-loaded",
            PICTURE_CLASS_LOADED: "loaded"
        }
    },
    "496474a4a9a27dc3a725": function (e, t, s) {
        "use strict";
        const { map: i } = s("9f16083eefb91be55d49")
            , r = {};
        class n {
            constructor(e, t, s, i) {
                this.mass = e,
                    this.stiffness = t,
                    this.damping = s,
                    this.initialVelocity = i,
                    this.m_w0 = Math.sqrt(this.stiffness / this.mass),
                    this.m_zeta = this.damping / (2 * Math.sqrt(this.stiffness * this.mass)),
                    this.m_zeta < 1 ? (this.m_wd = this.m_w0 * Math.sqrt(1 - this.m_zeta * this.m_zeta),
                        this.m_A = 1,
                        this.m_B = (this.m_zeta * this.m_w0 - this.initialVelocity) / this.m_wd) : (this.m_wd = 0,
                            this.m_A = 1,
                            this.m_B = -this.initialVelocity + this.m_w0)
            }
            solve(e) {
                return 1 - (e = this.m_zeta < 1 ? Math.exp(-e * this.m_zeta * this.m_w0) * (this.m_A * Math.cos(this.m_wd * e) + this.m_B * Math.sin(this.m_wd * e)) : (this.m_A + this.m_B * e) * Math.exp(-e * this.m_w0))
            }
        }
        const a = /\d*\.?\d+/g;
        n.fromCSSString = function (e) {
            let t = e.match(a);
            if (4 !== t.length)
                throw `SpringEasing could not convert ${cssString} to spring params`;
            let s = t.map(Number)
                , o = new n(...s);
            const h = o.solve.bind(o);
            let l = 0;
            let c = function () {
                if (r[e])
                    return r[e];
                const t = 1 / 6;
                let s, i = 0;
                for (; ;) {
                    l += t;
                    if (1 === h(l)) {
                        if (i++,
                            i >= 16) {
                            s = l * t;
                            break
                        }
                    } else
                        i = 0
                }
                return r[e] = s,
                    r[e]
            }();
            return function (e) {
                return 0 === e || 1 === e ? e : h(i(e, 0, 1, 0, c))
            }
        }
            ,
            e.exports = n
    },
    "4c5a90989d8112204cc7": function (e, t, s) {
        "use strict";
        e.exports = {
            BaseComponent: s("e71bbc5c417c8a0b8ee5")
        }
    },
    "503cddff7fa7d3d89971": function (e, t, s) {
        "use strict";
        var i = s("2e9f872243012d76d055")
            , r = function (e) {
                this.phase = e,
                    this.rafEmitter = new i,
                    this._cachePhaseIndex(),
                    this.requestAnimationFrame = this.requestAnimationFrame.bind(this),
                    this.cancelAnimationFrame = this.cancelAnimationFrame.bind(this),
                    this._onBeforeRAFExecutorStart = this._onBeforeRAFExecutorStart.bind(this),
                    this._onBeforeRAFExecutorPhase = this._onBeforeRAFExecutorPhase.bind(this),
                    this._onAfterRAFExecutorPhase = this._onAfterRAFExecutorPhase.bind(this),
                    this.rafEmitter.on(this.phase, this._onRAFExecuted.bind(this)),
                    this.rafEmitter.executor.eventEmitter.on("before:start", this._onBeforeRAFExecutorStart),
                    this.rafEmitter.executor.eventEmitter.on("before:" + this.phase, this._onBeforeRAFExecutorPhase),
                    this.rafEmitter.executor.eventEmitter.on("after:" + this.phase, this._onAfterRAFExecutorPhase),
                    this._frameCallbacks = [],
                    this._currentFrameCallbacks = [],
                    this._nextFrameCallbacks = [],
                    this._phaseActive = !1,
                    this._currentFrameID = -1,
                    this._cancelFrameIdx = -1,
                    this._frameCallbackLength = 0,
                    this._currentFrameCallbacksLength = 0,
                    this._nextFrameCallbacksLength = 0,
                    this._frameCallbackIteration = 0
            }
            , n = r.prototype;
        n.requestAnimationFrame = function (e, t) {
            return !0 === t && this.rafEmitter.executor.phaseIndex > 0 && this.rafEmitter.executor.phaseIndex <= this.phaseIndex ? this._phaseActive ? (this._currentFrameID = this.rafEmitter.executor.subscribeImmediate(this.rafEmitter, !0),
                this._frameCallbacks.push(this._currentFrameID, e),
                this._frameCallbackLength += 2) : (this._currentFrameID = this.rafEmitter.executor.subscribeImmediate(this.rafEmitter, !1),
                    this._currentFrameCallbacks.push(this._currentFrameID, e),
                    this._currentFrameCallbacksLength += 2) : (this._currentFrameID = this.rafEmitter.run(),
                        this._nextFrameCallbacks.push(this._currentFrameID, e),
                        this._nextFrameCallbacksLength += 2),
                this._currentFrameID
        }
            ,
            n.cancelAnimationFrame = function (e) {
                this._cancelFrameIdx = this._nextFrameCallbacks.indexOf(e),
                    this._cancelFrameIdx > -1 ? this._cancelNextAnimationFrame() : (this._cancelFrameIdx = this._currentFrameCallbacks.indexOf(e),
                        this._cancelFrameIdx > -1 ? this._cancelCurrentAnimationFrame() : (this._cancelFrameIdx = this._frameCallbacks.indexOf(e),
                            this._cancelFrameIdx > -1 && this._cancelRunningAnimationFrame()))
            }
            ,
            n._onRAFExecuted = function (e) {
                for (this._frameCallbackIteration = 0; this._frameCallbackIteration < this._frameCallbackLength; this._frameCallbackIteration += 2)
                    this._frameCallbacks[this._frameCallbackIteration + 1](e.time, e);
                this._frameCallbacks.length = 0,
                    this._frameCallbackLength = 0
            }
            ,
            n._onBeforeRAFExecutorStart = function () {
                Array.prototype.push.apply(this._currentFrameCallbacks, this._nextFrameCallbacks.splice(0, this._nextFrameCallbacksLength)),
                    this._currentFrameCallbacksLength = this._nextFrameCallbacksLength,
                    this._nextFrameCallbacks.length = 0,
                    this._nextFrameCallbacksLength = 0
            }
            ,
            n._onBeforeRAFExecutorPhase = function () {
                this._phaseActive = !0,
                    Array.prototype.push.apply(this._frameCallbacks, this._currentFrameCallbacks.splice(0, this._currentFrameCallbacksLength)),
                    this._frameCallbackLength = this._currentFrameCallbacksLength,
                    this._currentFrameCallbacks.length = 0,
                    this._currentFrameCallbacksLength = 0
            }
            ,
            n._onAfterRAFExecutorPhase = function () {
                this._phaseActive = !1
            }
            ,
            n._cachePhaseIndex = function () {
                this.phaseIndex = this.rafEmitter.executor.phases.indexOf(this.phase)
            }
            ,
            n._cancelRunningAnimationFrame = function () {
                this._frameCallbacks.splice(this._cancelFrameIdx, 2),
                    this._frameCallbackLength -= 2
            }
            ,
            n._cancelCurrentAnimationFrame = function () {
                this._currentFrameCallbacks.splice(this._cancelFrameIdx, 2),
                    this._currentFrameCallbacksLength -= 2
            }
            ,
            n._cancelNextAnimationFrame = function () {
                this._nextFrameCallbacks.splice(this._cancelFrameIdx, 2),
                    this._nextFrameCallbacksLength -= 2,
                    0 === this._nextFrameCallbacksLength && this.rafEmitter.cancel()
            }
            ,
            e.exports = r
    },
    "512c98a4a2ff451f5315": function (e, t, s) {
        "use strict";
        e.exports = s("e3837ecd848b3434334b")
    },
    "521debc7189810b4b872": function (e, t) {
        e.exports = function (e, t, s) {
            var i = Math.sin(s)
                , r = Math.cos(s)
                , n = t[4]
                , a = t[5]
                , o = t[6]
                , h = t[7]
                , l = t[8]
                , c = t[9]
                , u = t[10]
                , d = t[11];
            t !== e && (e[0] = t[0],
                e[1] = t[1],
                e[2] = t[2],
                e[3] = t[3],
                e[12] = t[12],
                e[13] = t[13],
                e[14] = t[14],
                e[15] = t[15]);
            return e[4] = n * r + l * i,
                e[5] = a * r + c * i,
                e[6] = o * r + u * i,
                e[7] = h * r + d * i,
                e[8] = l * r - n * i,
                e[9] = c * r - a * i,
                e[10] = u * r - o * i,
                e[11] = d * r - h * i,
                e
        }
    },
    "544a7721bf718f41cb3a": function (e, t, s) {
        "use strict";
        var i = s("c49cdc2e741b4b837384").SharedInstance
            , r = s("c33087e37c32de2ef66c").majorVersionNumber
            , n = function () {
                this._currentID = 0
            };
        n.prototype.getNewID = function () {
            return this._currentID++,
                "raf:" + this._currentID
        }
            ,
            e.exports = i.share("@marcom/ac-raf-emitter/sharedRAFEmitterIDGeneratorInstance", r, n)
    },
    "54816d082d7453fac06b": function (e, t, s) {
        "use strict";
        let i;
        try {
            i = s("c356674424719f1c4ee0").observer.Gallery
        } catch (e) { }
        e.exports = {
            created(e) {
                this.analytics = {
                    lastTrackedItem: null,
                    observer: null,
                    name: this.el.getAttribute("data-analytics-gallery-id") || this.el.getAttribute("id"),
                    events: {
                        UPDATE: "update",
                        UPDATE_COMPLETE: "update:complete"
                    }
                }
            },
            mounted() {
                i && (this.analytics.name || (console.warn("No ID attribute found on the Mixin Gallery element - please add an ID", this),
                    this.analytics.name = "null"),
                    this.analytics.observer = new i(this, {
                        galleryName: this.analytics.name,
                        beforeUpdateEvent: this.analytics.events.UPDATE,
                        afterUpdateEvent: this.analytics.events.UPDATE_COMPLETE,
                        trackAutoRotate: !0
                    }))
            },
            onItemChangeCompleted(e) {
                if (!e.previous || e.current === this.analytics.lastTrackedItem || e.current === e.previous && !this.analytics.lastTrackedItem)
                    return;
                this.analytics.lastTrackedItem = e.current;
                let t = {
                    incoming: {
                        id: e.current.analyticsId
                    },
                    outgoing: {
                        id: e.previous.analyticsId
                    },
                    interactionEvent: this.lastInteractionEvent
                };
                this.trigger(this.analytics.events.UPDATE_COMPLETE, t)
            }
        }
    },
    "55db0a3123813582788e": function (e, t, s) {
        "use strict";
        e.exports = {
            onItemChangeCompleted(e) {
                const { previous: t, current: s } = this.selections.completed;
                t && t !== s && t.deselect(),
                    s.select()
            }
        }
    },
    "560dbdf6128482b8ed1e": function (e, t, s) {
        "use strict";
        class i {
            constructor() {
                this._events = {}
            }
            on(e, t) {
                return this._events[e] = this._events[e] || [],
                    this._events[e].unshift(t),
                    t
            }
            once(e, t) {
                const s = i => {
                    this.off(e, s),
                        void 0 !== i ? t(i) : t()
                }
                    ;
                return this.on(e, s)
            }
            off(e, t) {
                if (!this.has(e))
                    return;
                if (!t)
                    return void delete this._events[e];
                const s = this._events[e].indexOf(t);
                -1 !== s && this._events[e].splice(s, 1)
            }
            trigger(e, t) {
                if (this.has(e))
                    for (let s = this._events[e].length - 1; s >= 0; s--)
                        void 0 !== t ? this._events[e][s](t) : this._events[e][s]()
            }
            has(e) {
                return e in this._events && 0 !== this._events[e].length
            }
            destroy() {
                this._events = null
            }
        }
        i.EventEmitterMicro = i,
            e.exports = i
    },
    "5a0be9f8db35ba1adcd9": function (e, t, s) {
        "use strict";
        let i = !1
            , r = !1
            , n = []
            , a = -1;
        e.exports = {
            NUMBER_OF_FRAMES_TO_WAIT: 30,
            add: function (e) {
                if (r && e(),
                    n.push(e),
                    i)
                    return;
                i = !0;
                let t = document.documentElement.scrollHeight
                    , s = 0;
                const o = () => {
                    let e = document.documentElement.scrollHeight;
                    if (t !== e)
                        s = 0;
                    else if (s++,
                        s >= this.NUMBER_OF_FRAMES_TO_WAIT)
                        return void n.forEach((e => e()));
                    t = e,
                        a = requestAnimationFrame(o)
                }
                    ;
                a = requestAnimationFrame(o)
            },
            reset() {
                cancelAnimationFrame(a),
                    i = !1,
                    r = !1,
                    n = []
            }
        }
    },
    "5b76680fc1adea3ac4fd": function (e, t, s) {
        "use strict";
        const { trim: i, getStringNumbers: r, getStringNonNumbers: n, reconstructStringWithNumbers: a } = s("20b9139e307ecaf5a0ee")
            , o = /^\s*?M[(-?\d)|\s]/
            , h = /^(inset|circle|ellipse|polygon|path)\(/
            , l = e => o.test(e)
            , c = e => h.test(e);
        e.exports = {
            install(e, t) {
                e.plugins.parser.includes(this) || e.plugins.parser.push(this)
            },
            parseExpression: (e, t) => "string" == typeof t && (l(t) || c(t)) ? r(t) : null,
            scalePath(e, t) {
                const s = this.parseExpression(null, e)
                    , i = n(e);
                for (let e = 0, i = s.length; e < i; e++)
                    s[e] = s[e] * t;
                return this.reconstructPath(s, i)
            },
            trim: i,
            getPathStrings: n,
            getPathNumbers: r,
            reconstructPath: a
        }
    },
    "61ceace6ab1a1e6cd886": function (e, t, s) {
        "use strict";
        e.exports = {
            beforeCreate() {
                document.body._animInfo && (this.anim = document.body._animInfo.group.anim,
                    this.model.pageMetrics = this.anim.model.pageMetrics)
            },
            addKeyframe(e) {
                const t = e.el || this.el;
                return (e.group || this.anim).addKeyframe(t, e)
            },
            addDiscreteEvent(e) {
                e.event = e.event || "Generic-Event-Name-" + tmpUUID++;
                let t = void 0 !== e.end && e.end !== e.start;
                const s = this.addKeyframe(e);
                return t ? (e.onEnterOnce && s.controller.once(e.event + ":enter", e.onEnterOnce),
                    e.onExitOnce && s.controller.once(e.event + ":exit", e.onExitOnce),
                    e.onEnter && s.controller.on(e.event + ":enter", e.onEnter),
                    e.onExit && s.controller.on(e.event + ":exit", e.onExit)) : (e.onEventOnce && s.controller.once(e.event, e.onEventOnce),
                        e.onEventReverseOnce && s.controller.once(e.event + ":reverse", e.onEventReverseOnce),
                        e.onEvent && s.controller.on(e.event, e.onEvent),
                        e.onEventReverse && s.controller.on(e.event + ":reverse", e.onEventReverse)),
                    s
            },
            addRAFLoop(e) {
                let t = ["start", "end"];
                if (!t.every((t => e.hasOwnProperty(t))))
                    return void console.log("BubbleGum.BaseComponent::addRAFLoop required options are missing: " + t.join(" "));
                const s = new RAFEmitter.create;
                s.on("update", e.onUpdate || noop),
                    s.on("draw", e.onDraw || noop),
                    s.on("draw", (() => s.run()));
                const { onEnter: i, onExit: r } = e;
                return e.onEnter = () => {
                    s.run(),
                        i && i()
                }
                    ,
                    e.onExit = () => {
                        s.cancel(),
                            r && r()
                    }
                    ,
                    this.addDiscreteEvent(e)
            },
            addContinuousEvent(e) {
                e.onDraw || console.log("BubbleGum.BaseComponent::addContinuousEvent required option `onDraw` is missing. Consider using a regular keyframe if you do not need a callback"),
                    e.event = e.event || "Generic-Event-Name-" + tmpUUID++;
                let t = this.addKeyframe(e);
                return t.controller.on(e.event, e.onDraw),
                    t
            }
        }
    },
    "643f8602ceadf2dad513": function (e, t, s) {
        "use strict";
        const { SharedInstance: i } = s("c49cdc2e741b4b837384")
            , r = e => `${e[0].toUpperCase() + e.slice(1)}`
            , n = ["before:update", "update", "after:update", "before:draw", "draw", "after:draw"]
            , a = (e, t, s) => {
                let i = r(s);
                [`before${i}`, s, `after${i}`].forEach((e => {
                    const s = e.replace(/[A-Z]/, (e => `:${e[0].toLowerCase()}`));
                    t[e] = e => t.once(s, e, !0),
                        t[`next${r(e)}`] = e => {
                            let i = 0
                                , r = () => {
                                    if (1 == i++)
                                        return e(),
                                            t.off(s, r);
                                    t.run()
                                }
                                ;
                            return t.on(s, r, !0)
                        }
                        ,
                        t[`cancel${r(e)}`] = t[`cancelNext${r(e)}`] = e => t.off(s, e)
                }
                ))
            }
            ;
        class o {
            constructor() {
                this.scheduled = !1,
                    this.e = {}
            }
            setExec(e) {
                return this.exec = e,
                    a(this.exec, this, "update"),
                    a(this.exec, this, "draw"),
                    this
            }
            run() {
                this.scheduled || (this.exec.schedule(this),
                    this.scheduled = !0)
            }
            destroy() {
                this.cancel(),
                    Object.freeze(this.e = {})
            }
            cancel() {
                this.scheduled = !1,
                    this.exec.emitters.delete(this)
            }
            on(e, t, s) {
                return s && this.run(),
                    this.e[e] = this.e[e] || [],
                    this.e[e].push(t),
                    t
            }
            once(e, t, s) {
                const i = () => {
                    this.off(e, i),
                        t()
                }
                    ;
                return this.on(e, i, s)
            }
            has(e) {
                return e in this.e && 0 !== this.e[e].size
            }
            off(e, t) {
                if (!this.has(e))
                    return;
                if (!t)
                    return void delete this.e[e];
                const s = this.e[e].indexOf(t);
                -1 !== s && this.e[e].splice(s, 1)
            }
            trigger(e) {
                this.has(e) && this.e[e].slice().forEach((t => {
                    this.e[e].includes(t) && t()
                }
                ))
            }
        }
        const h = i.share("RAFEmitter", "1.x", new class extends o {
            constructor() {
                super(),
                    this.raf = "undefined" != typeof window ? window.requestAnimationFrame.bind(window) : () => { }
                    ,
                    this.emitters = new Set([this]),
                    this.setExec(this)
            }
            cancel() { }
            destroy() { }
            create() {
                return (new o).setExec(this)
            }
            schedule(e) {
                this.emitters.add(e),
                    this.scheduled || (this.scheduled = !0,
                        this.raf(this.perform.bind(this)))
            }
            perform() {
                this.scheduled = !1;
                let e = this.emitters;
                this.emitters = new Set([this]),
                    n.forEach((t => {
                        e.forEach((e => {
                            t === n[0] && (e.scheduled = !1),
                                e.trigger(t)
                        }
                        ))
                    }
                    ))
            }
        }
        );
        e.exports = {
            RAFExecutor: h,
            beforeUpdate: h.beforeUpdate,
            update: h.update,
            afterUpdate: h.afterUpdate,
            beforeDraw: h.beforeDraw,
            draw: h.draw,
            afterDraw: h.afterDraw,
            nextBeforeUpdate: h.nextBeforeUpdate,
            nextUpdate: h.nextUpdate,
            nextAfterUpdate: h.nextAfterUpdate,
            nextBeforeDraw: h.nextBeforeDraw,
            nextDraw: h.nextDraw,
            nextAfterDraw: h.nextAfterDraw,
            cancelBeforeUpdate: h.cancelBeforeUpdate,
            cancelUpdate: h.cancelUpdate,
            cancelAfterUpdate: h.cancelAfterUpdate,
            cancelBeforeDraw: h.cancelBeforeDraw,
            cancelDraw: h.cancelDraw,
            cancelAfterDraw: h.cancelAfterDraw,
            cancelNextBeforeUpdate: h.cancelNextBeforeUpdate,
            cancelNextUpdate: h.cancelNextUpdate,
            cancelNextAfterUpdate: h.cancelNextAfterUpdate,
            cancelNextBeforeDraw: h.cancelNextBeforeDraw,
            cancelNextDraw: h.cancelNextDraw,
            cancelNextAfterDraw: h.cancelNextAfterDraw
        }
    },
    "669ca876e133ff251204": function (e, t, s) {
        "use strict";
        const { nextDraw: i } = s("643f8602ceadf2dad513");
        e.exports = {
            combine: function (e) {
                let t = "mixin_mask_" + Math.random().toString(16).slice(2);
                const s = {
                    beforeCreate() {
                        this[t] = r(this.model.pageMetrics.breakpoint),
                            n(this, "beforeCreate")
                    },
                    onBreakpointChange(e) {
                        const s = r(e.breakpoint);
                        s !== this[t] && (n(this, "destroy"),
                            this[t] = s,
                            i((() => {
                                n(this, "beforeCreate", this.model.options),
                                    n(this, "created", this.model.options),
                                    n(this, "beforeMount", this.model.options),
                                    n(this, "itemsCreated"),
                                    n(this, "mounted")
                            }
                            )))
                    },
                    destroy() {
                        n(this, "destroy"),
                            this[t] = null
                    }
                }
                    , r = function (t) {
                        let s = e.find((e => e.breakpointMask.includes(t)));
                        if (!s)
                            throw `Cannot find mode for current breakpoint ${t}. Current Settings ${e}`;
                        return s.mixin
                    };
                let n = function (e, s, ...i) {
                    if (e[t][s])
                        return e[t][s].apply(e, i)
                };
                return e.forEach((function (e) {
                    e.mixin || (e.mixin = {}),
                        Object.keys(e.mixin).forEach((e => s[e] = s[e] || function (...t) {
                            return n(this, e, ...t)
                        }
                        ))
                }
                )),
                    s
            }
        }
    },
    "67f1696ed2f1f05da586": function (e, t, s) {
        "use strict";
        var i = s("42cde9762f2ca38d86d0");
        e.exports = function (e) {
            return function () {
                if (i && "object" == typeof window.console && "function" == typeof console[e])
                    return console[e].apply(console, Array.prototype.slice.call(arguments, 0))
            }
        }
    },
    "68938e58d748d4e25763": function (e, t, s) {
        "use strict";
        var i, r = s("46f963b8a5ded44fa936").EventEmitterMicro, n = s("f7b6fa2a6859a7397d22"), a = s("544a7721bf718f41cb3a");
        function o(e) {
            e = e || {},
                r.call(this),
                this.id = a.getNewID(),
                this.executor = e.executor || n,
                this._reset(),
                this._willRun = !1,
                this._didDestroy = !1
        }
        (i = o.prototype = Object.create(r.prototype)).run = function () {
            return this._willRun || (this._willRun = !0),
                this._subscribe()
        }
            ,
            i.cancel = function () {
                this._unsubscribe(),
                    this._willRun && (this._willRun = !1),
                    this._reset()
            }
            ,
            i.destroy = function () {
                var e = this.willRun();
                return this.cancel(),
                    this.executor = null,
                    r.prototype.destroy.call(this),
                    this._didDestroy = !0,
                    e
            }
            ,
            i.willRun = function () {
                return this._willRun
            }
            ,
            i.isRunning = function () {
                return this._isRunning
            }
            ,
            i._subscribe = function () {
                return this.executor.subscribe(this)
            }
            ,
            i._unsubscribe = function () {
                return this.executor.unsubscribe(this)
            }
            ,
            i._onAnimationFrameStart = function (e) {
                this._isRunning = !0,
                    this._willRun = !1,
                    this._didEmitFrameData || (this._didEmitFrameData = !0,
                        this.trigger("start", e))
            }
            ,
            i._onAnimationFrameEnd = function (e) {
                this._willRun || (this.trigger("stop", e),
                    this._reset())
            }
            ,
            i._reset = function () {
                this._didEmitFrameData = !1,
                    this._isRunning = !1
            }
            ,
            e.exports = o
    },
    "698256508d5f1b559d31": function (e, t, s) {
        "use strict";
        const i = s("485926845f0727397331").PICTURE_CLASS_LOADED
            , r = s("485926845f0727397331").PICTURE_DATA_LOADED
            , n = s("485926845f0727397331").PICTURE_DATA_EMPTY_SOURCE;
        e.exports = (window.__pictureElementInstancesLoaded = new Map,
            void (window.__lp = function (e) {
                const t = e.target.parentElement;
                t.querySelector(`[${n}]`) ? e.stopImmediatePropagation() : (t.classList.add(`${i}`),
                    t.setAttribute(`${r}`, ""),
                    window.__pictureElementInstancesLoaded.set(t.id, t),
                    e.target.onload = null)
            }
            ))
    },
    "75103bc080a6d9841271": function (e, t, s) {
        "use strict";
        const i = s("360f8d894a09bb6d5c53");
        e.exports = function (e) {
            i(e, "tabindex", "-1")
        }
    },
    "764ef685b080ee8b2e05": function (e, t, s) {
        "use strict";
        var i = s("eea0135b10d234f8ac5a");
        let r = e => {
            i.isTabbableElement(e) || e.setAttribute("tabindex", "0")
        }
            ;
        e.exports = function (e) {
            e instanceof Node ? r(e) : e.forEach((e => {
                r(e)
            }
            ))
        }
    },
    "7687cf5d7929eea0f8b8": function (e, t, s) {
        "use strict";
        const i = ["INPUT", "SELECT", "TEXTAREA"];
        e.exports = {
            created() {
                this.handleIntersect = this.handleIntersect.bind(this),
                    this.onKeyDown = this.onKeyDown.bind(this),
                    this.observer = new IntersectionObserver(this.handleIntersect),
                    this.observer.observe(this.el),
                    this.isInView = !1
            },
            destroy() {
                window.removeEventListener("keydown", this.onKeyDown),
                    this.observer.disconnect(),
                    this.observer = null,
                    this.isInView = !1
            },
            handleIntersect(e) {
                e.forEach((e => {
                    this.isInView = e.isIntersecting,
                        e.isIntersecting ? window.addEventListener("keydown", this.onKeyDown) : window.removeEventListener("keydown", this.onKeyDown)
                }
                ))
            },
            onKeyDown(e) {
                if (37 !== e.keyCode && 39 !== e.keyCode || this.inputHasFocus())
                    return;
                let t = this.model.IsRTL ? -1 : 1
                    , s = 37 === e.keyCode ? -1 : 1;
                this.lastInteractionEvent = e;
                const i = this.currentIndex + s * t;
                this.animateToItem(i)
            },
            inputHasFocus: function () {
                return -1 !== i.indexOf(document.activeElement.nodeName)
            }
        }
    },
    "785589ecd0724a5b74a3": function (e, t, s) {
        "use strict";
        const i = s("39aeb258553c81991b0a")
            , r = s("a5a89c99980108890e7d");
        e.exports = class extends i {
            constructor(e, t, s, i, n = !1, a = void 0) {
                super(e, t, s, i = r(i), n, a)
            }
            set(e) {
                let t = this.current;
                this.round && (t = Math.round(t)),
                    this.suffix && (t += this.suffix),
                    e.setProperty(this.key, t)
            }
            unset(e) {
                e.removeProperty(this.key)
            }
        }
    },
    "79e704c653d520f6b44b": function (e, t, s) {
        "use strict";
        var i = s("400af10f339f8153252b");
        e.exports = i.requestAnimationFrame("draw")
    },
    "7eb918e382e2c586283f": function (e, t, s) {
        "use strict";
        e.exports = {
            AUTOCOMPLETE: "aria-autocomplete",
            CHECKED: "aria-checked",
            DISABLED: "aria-disabled",
            EXPANDED: "aria-expanded",
            HASPOPUP: "aria-haspopup",
            HIDDEN: "aria-hidden",
            INVALID: "aria-invalid",
            LABEL: "aria-label",
            LEVEL: "aria-level",
            MULTILINE: "aria-multiline",
            MULTISELECTABLE: "aria-multiselectable",
            ORIENTATION: "aria-orientation",
            PRESSED: "aria-pressed",
            READONLY: "aria-readonly",
            REQUIRED: "aria-required",
            SELECTED: "aria-selected",
            SORT: "aria-sort",
            VALUEMAX: "aria-valuemax",
            VALUEMIN: "aria-valuemin",
            VALUENOW: "aria-valuenow",
            VALUETEXT: "aria-valuetext",
            ATOMIC: "aria-atomic",
            BUSY: "aria-busy",
            LIVE: "aria-live",
            RELEVANT: "aria-relevant",
            DROPEFFECT: "aria-dropeffect",
            GRABBED: "aria-grabbed",
            ACTIVEDESCENDANT: "aria-activedescendant",
            CONTROLS: "aria-controls",
            DESCRIBEDBY: "aria-describedby",
            FLOWTO: "aria-flowto",
            LABELLEDBY: "aria-labelledby",
            OWNS: "aria-owns",
            POSINSET: "aria-posinset",
            SETSIZE: "aria-setsize"
        }
    },
    "8509db895c47c71872b9": function (e, t, s) {
        "use strict";
        e.exports = {
            keyMap: s("512c98a4a2ff451f5315"),
            ariaMap: s("7eb918e382e2c586283f"),
            roleMap: s("0dd86e5712dabaa34ab3"),
            focusableElement: s("c48bc5d95a63efd7e6a1"),
            disableTabbable: s("75103bc080a6d9841271"),
            enableTabbable: s("764ef685b080ee8b2e05"),
            hideSiblingElements: s("db7326be7d957be81041"),
            showSiblingElements: s("f05c6ad6d9dff40681ba"),
            hide: s("e74bcc866cf53833f3c4"),
            show: s("d7756d5b864d1ed059fc"),
            setAttributeForElements: s("360f8d894a09bb6d5c53"),
            setAttributes: s("38ca14e30998a14e2d4b"),
            removeAttributes: s("b23c99662162beb9c062"),
            EventProxy: s("3559a6f979bcb710e7fc"),
            TabManager: s("eea0135b10d234f8ac5a"),
            ArrowNavigation: s("e67e3b0b6b5440e9e2a9"),
            RoamingTabIndex: s("20c9c2cf20509a23e58c"),
            CircularTab: s("2428fd0c3cf7b7ac6e44"),
            TextZoom: s("dd8a834e9813b42e1f7c")
        }
    },
    "878164ec4b17891e307d": function (e, t, s) {
        "use strict";
        const i = s("95c298c32e861439b712")
            , r = s("698256508d5f1b559d31");
        e.exports = {
            PictureLazyLoading: i,
            PictureHead: r
        }
    },
    "8b9a62698e2024c668ad": function (e, t, s) {
        "use strict";
        e.exports = class {
            constructor(e, t) {
                this.a = e.top - t,
                    this.a < 0 && (this.a = e.top),
                    this.b = e.top,
                    this.d = e.bottom,
                    this.c = Math.max(this.d - t, this.b)
            }
        }
    },
    "8e3d392f2055ac645896": function (e, t, s) {
        "use strict";
        const i = s("46f963b8a5ded44fa936").EventEmitterMicro
            , r = s("5a0be9f8db35ba1adcd9")
            , n = s("4c5a90989d8112204cc7")
            , a = {};
        class o extends i {
            constructor(e, t = {}) {
                if (!t.anim)
                    throw "Anim is no longer bundled with BubbleGum. Please pass Anim when initialize BubbleGum: `new BubbleGum(document.querySelector('main'), {anim: AnimSystem})`";
                super(),
                    this.el = e,
                    this.anim = t.anim,
                    this.componentAttribute = t.attribute || "data-component-list",
                    this.components = [],
                    this.componentsInitialized = !1,
                    this.el.getAttribute("data-anim-scroll-group") || this.el.setAttribute("data-anim-scroll-group", "bubble-gum-group"),
                    r.add((() => {
                        this.anim.initialize().then((() => {
                            this.initComponents(),
                                this.setupEvents(),
                                this.components.forEach((e => e.mounted())),
                                this.trigger(o.EVENTS.DOM_COMPONENTS_MOUNTED)
                        }
                        ))
                    }
                    ))
            }
            initComponents() {
                const e = Array.prototype.slice.call(this.el.querySelectorAll(`[${this.componentAttribute}]`));
                this.el.hasAttribute(this.componentAttribute) && e.push(this.el);
                for (let t = 0; t < e.length; t++) {
                    let s = e[t]
                        , i = s.getAttribute(this.componentAttribute).split(" ");
                    for (let e = 0, t = i.length; e < t; e++) {
                        let t = i[e];
                        "" !== t && " " !== t && this.addComponent({
                            el: s,
                            componentName: t
                        })
                    }
                }
                this.componentsInitialized = !0
            }
            setupEvents() {
                this.onResizeDebounced = this.onResizeDebounced.bind(this),
                    this.onResizeImmediate = this.onResizeImmediate.bind(this),
                    this.onBreakpointChange = this.onBreakpointChange.bind(this),
                    this.anim.on(this.anim.model.PageEvents.ON_RESIZE_IMMEDIATE, this.onResizeImmediate),
                    this.anim.on(this.anim.model.PageEvents.ON_RESIZE_DEBOUNCED, this.onResizeDebounced),
                    this.anim.on(this.anim.model.PageEvents.ON_BREAKPOINT_CHANGE, this.onBreakpointChange)
            }
            addComponent(e) {
                const { el: t, componentName: s, data: i } = e;
                if (!n.hasOwnProperty(s))
                    throw "BubbleGum::addComponent could not add component to '" + t.className + "'. No component type '" + s + "' found!";
                const r = n[s];
                if (!o.componentIsSupported(r, s))
                    return void 0 === a[s] && (console.log("BubbleGum::addComponent unsupported component '" + s + "'. Reason: '" + s + ".IS_SUPPORTED' returned false"),
                        a[s] = !0),
                        null;
                let h = t.dataset.componentList || "";
                h.includes(s) || (t.dataset.componentList = h.split(" ").concat(s).join(" "));
                let l = new r({
                    el: t,
                    data: i,
                    componentName: e.componentName,
                    gum: this,
                    pageMetrics: this.anim.model.pageMetrics
                });
                return this.components.push(l),
                    this.componentsInitialized && l.mounted(),
                    l
            }
            removeComponent(e) {
                const t = this.components.indexOf(e);
                -1 !== t && (this.components.splice(t, 1),
                    e.el.dataset.componentList = e.el.dataset.componentList.split(" ").filter((t => t !== e.componentName)).join(" "),
                    e.destroy())
            }
            getComponentOfType(e, t = document.documentElement) {
                const s = `[${this.componentAttribute}*=${e}]`
                    , i = t.matches(s) ? t : t.querySelector(s);
                return i ? this.components.find((t => t instanceof n[e] && t.el === i)) : null
            }
            getComponentsOfType(e, t = document.documentElement) {
                const s = `[${this.componentAttribute}*=${e}]`
                    , i = t.matches(s) ? [t] : Array.from(t.querySelectorAll(s));
                return this.components.filter((t => t instanceof n[e] && i.includes(t.el)))
            }
            getComponentsForElement(e) {
                return this.components.filter((t => t.el === e))
            }
            onResizeImmediate() {
                this.components.forEach((e => e.onResizeImmediate(this.anim.model.pageMetrics)))
            }
            onResizeDebounced() {
                this.components.forEach((e => e.onResizeDebounced(this.anim.model.pageMetrics)))
            }
            onBreakpointChange() {
                this.components.forEach((e => e.onBreakpointChange(this.anim.model.pageMetrics)))
            }
            static componentIsSupported(e, t) {
                const s = e.IS_SUPPORTED;
                if (void 0 === s)
                    return !0;
                if ("function" != typeof s)
                    return console.error('BubbleGum::addComponent error in "' + t + '".IS_SUPPORTED - it should be a function which returns true/false'),
                        !0;
                const i = e.IS_SUPPORTED();
                return void 0 === i ? (console.error('BubbleGum::addComponent error in "' + t + '".IS_SUPPORTED - it should be a function which returns true/false'),
                    !0) : i
            }
        }
        o.EVENTS = {
            DOM_COMPONENTS_MOUNTED: "DOM_COMPONENTS_MOUNTED"
        },
            e.exports = o
    },
    "920a3b95e0f56ede04fe": function (e, t, s) {
        "use strict";
        e.exports = {
            beforeCreate() {
                Object.defineProperties(this, {
                    currentItem: {
                        configurable: !0,
                        get: () => this._items[this.wrappedIndex(this.currentIndex)]
                    }
                })
            },
            wrappedIndex(e) {
                return (e %= this._items.length) < 0 ? this._items.length + e : e
            },
            getItemForTrigger(e) {
                return this._items.find((t => t.id === e))
            }
        }
    },
    "92ffabb4efcde019ceb6": function (e, t) {
        e.exports = function (e) {
            return e && e.__esModule ? e : {
                default: e
            }
        }
            ,
            e.exports.__esModule = !0,
            e.exports.default = e.exports
    },
    "95c298c32e861439b712": function (e, t, s) {
        "use strict";
        const i = s("485926845f0727397331").PICTURE_DATA_LAZY
            , r = s("485926845f0727397331").PICTURE_DATA_EMPTY_SOURCE
            , n = s("485926845f0727397331").PICTURE_DATA_DOWNLOAD_AREA_KEYFRAME;
        e.exports = class {
            constructor(e = {}) {
                this.options = e,
                    this._init()
            }
            _init() {
                this._pictures = Array.from(document.querySelectorAll(`*[${i}]`)),
                    this.AnimSystem = this._findAnim(),
                    null !== this.AnimSystem && (this._scrollGroup = this.AnimSystem.createScrollGroup(document.documentElement, {
                        name: "Picture lazy-load"
                    }),
                        this._injectSources(),
                        this._addKeyframesToImages(),
                        this._addMethodsToPictures())
            }
            _addMethodsToPictures() {
                this._pictures.forEach((e => {
                    e.forceLoad = () => {
                        this._downloadImage(e)
                    }
                }
                ))
            }
            _injectSources() {
                this._pictures.forEach((e => {
                    const t = e.nextElementSibling;
                    if (t && "NOSCRIPT" === t.nodeName) {
                        const s = e.querySelector("img")
                            , i = t.textContent.match(/<source .+ \/>/g);
                        i && s.insertAdjacentHTML("beforebegin", i.join(""))
                    }
                }
                ))
            }
            _defineKeyframeOptions(e) {
                const t = e.getAttribute(n) || "{}";
                return Object.assign({}, {
                    start: "t - 200vh",
                    end: "b + 100vh",
                    event: "PictureLazyLoading"
                }, JSON.parse(t))
            }
            _addKeyframesToImages() {
                this._pictures.forEach((e => {
                    let t = this._defineKeyframeOptions(e);
                    this._scrollGroup.addKeyframe(e, t).controller.once("PictureLazyLoading:enter", (() => {
                        this._imageIsInLoadRange(e)
                    }
                    ))
                }
                ))
            }
            _imageIsInLoadRange(e) {
                e.querySelector("img") && this._downloadImage(e)
            }
            _downloadImage(e) {
                const t = e.querySelector(`[${r}]`);
                t && e.removeChild(t)
            }
            _findAnim() {
                var e = Array.from(document.querySelectorAll("[data-anim-group],[data-anim-scroll-group],[data-anim-time-group]"));
                return e.map((e => e._animInfo ? e._animInfo.group : null)).filter((e => null !== e)),
                    e[0] && e[0]._animInfo ? e[0]._animInfo.group.anim : (console.error("PictureLazyLoading: AnimSystem not found, please initialize anim before instantiating"),
                        null)
            }
        }
    },
    "9663601b8c541cc6b84a": function (e, t, s) {
        "use strict";
        const i = s("290187186229f5a261f1")
            , r = s("02626d508b2193f30fcb")
            , n = s("920a3b95e0f56ede04fe")
            , a = s("f55b5fc73ae9bb63f1ac")
            , o = s("61ceace6ab1a1e6cd886")
            , h = s("a61dc59095bfbff0d3c6")
            , l = s("f6acc8304ab5c08b3748")
            , c = s("d2b3e852b7aa959c38b0")
            , u = s("19d7aeb66f72b8571bd9")
            , d = s("d3f9001a19144a83c3b0")
            , m = ["beforeCreate", "created", "beforeMount", "createItems", "itemsCreated", "mounted", "animateToItem", "onItemChangeInitiated", "onItemChangeOccurred", "onItemChangeCompleted", "onResizeImmediate", "onBreakpointChange", "onResizeDebounced", "destroy"];
        class f extends i {
            constructor(e) {
                super(e),
                    this.el = e.el,
                    this.model = Object.assign({
                        options: e
                    }, JSON.parse(JSON.stringify(r))),
                    this.model.Item.ConstructorFunction = r.Item.ConstructorFunction,
                    this._items = [],
                    this.currentIndex = 0,
                    m.forEach((e => {
                        this[e] = (...t) => {
                            this[`__${e}`] && this[`__${e}`].forEach((e => e.apply(this, t)))
                        }
                    }
                    ));
                const t = this.destroy;
                this.destroy = (...e) => {
                    t.apply(this, e),
                        i.prototype.destroy.call(this)
                }
                    ,
                    this.on(r.Events.ITEM_CHANGE_INITIATED, this.onItemChangeInitiated),
                    this.on(r.Events.ITEM_CHANGE_OCCURRED, this.onItemChangeOccurred),
                    this.on(r.Events.ITEM_CHANGE_COMPLETED, this.onItemChangeCompleted),
                    ["beforeCreate", "created", "beforeMount", "createItems"].forEach((t => this[t](e)))
            }
        }
        f.withMixins = (...e) => {
            const t = e.findIndex((e => "excluding" in e));
            let s = new Set;
            t >= 0 && (e[t].excluding.forEach((e => s.add(e))),
                e.splice(t));
            const i = class extends f {
            }
                , r = i.prototype;
            let p = [n, h, o, d].filter((e => !s.has(e)))
                , b = [l, u, a, c].filter((e => !s.has(e)));
            return e.unshift(...p),
                e.push(...b),
                e.forEach((e => {
                    for (const t in e)
                        m.includes(t) ? (r[`__${t}`] = r[`__${t}`] || [],
                            r[`__${t}`].push(e[t])) : r[t] = e[t]
                }
                )),
                i
        }
            ,
            e.exports = f
    },
    "989c00b8245eaf938b3f": function (e, t, s) {
        "use strict";
        const i = {
            GUI_INSTANCE: null,
            ANIM_INSTANCE: null,
            VIEWPORT_EMITTER_ELEMENT: void 0,
            LOCAL_STORAGE_KEYS: {
                GuiPosition: "anim-ui.position",
                GroupCollapsedStates: "anim-ui.group-collapsed-states",
                scrollY: "anim-ui.scrollY-position",
                path: "anim-ui.path"
            },
            RESIZE_TIMEOUT: -1,
            BREAKPOINTS: [{
                name: "S",
                mediaQuery: "only screen and (max-width: 734px)"
            }, {
                name: "M",
                mediaQuery: "only screen and (max-width: 1068px)"
            }, {
                name: "L",
                mediaQuery: "only screen and (min-width: 1069px)"
            }],
            getBreakpoint: function () {
                for (let e = 0; e < i.BREAKPOINTS.length; e++) {
                    let t = i.BREAKPOINTS[e];
                    if (window.matchMedia(t.mediaQuery).matches)
                        return t.name
                }
            },
            KeyframeDefaults: {
                ease: 1,
                epsilon: .05,
                preserveState: !1,
                easeFunctionString: "linear",
                easeFunction: "linear",
                hold: !1,
                snapAtCreation: !1,
                toggle: !1,
                breakpointMask: "SMLX",
                event: "",
                disabledWhen: [],
                cssClass: ""
            },
            KeyframeTypes: {
                Interpolation: 0,
                InterpolationForward: 1,
                CSSClass: 2,
                Event: 3
            },
            EVENTS: {
                ON_DOM_KEYFRAMES_CREATED: "ON_DOM_KEYFRAMES_CREATED",
                ON_DOM_GROUPS_CREATED: "ON_DOM_GROUPS_CREATED",
                ON_GROUP_CREATED: "ON_GROUP_CREATED",
                ON_KEYFRAME_UPDATED: "ON_KEYFRAME_UPDATED",
                ON_TIMELINE_START: "ON_TIMELINE_START",
                ON_TIMELINE_UPDATE: "ON_TIMELINE_UPDATE",
                ON_TIMELINE_COMPLETE: "ON_TIMELINE_COMPLETE",
                ON_CHAPTER_INITIATED: "ON_CHAPTER_INITIATED",
                ON_CHAPTER_OCCURRED: "ON_CHAPTER_OCCURRED",
                ON_CHAPTER_COMPLETED: "ON_CHAPTER_COMPLETED"
            },
            PageEvents: {
                ON_SCROLL: "ON_SCROLL",
                ON_RESIZE_IMMEDIATE: "ON_RESIZE_IMMEDIATE",
                ON_RESIZE_DEBOUNCED: "ON_RESIZE_DEBOUNCED",
                ON_BREAKPOINT_CHANGE: "ON_BREAKPOINT_CHANGE"
            },
            KeyframeJSONReservedWords: ["event", "cssClass", "style", "anchors", "start", "end", "epsilon", "easeFunction", "ease", "breakpointMask", "disabledWhen"],
            TweenProps: s("b74d3590f93927623dc3"),
            TargetValue: s("39aeb258553c81991b0a"),
            CSSTargetValue: s("785589ecd0724a5b74a3"),
            pageMetrics: new function () {
                this.scrollX = 0,
                    this.scrollY = 0,
                    this.windowWidth = 0,
                    this.windowHeight = 0,
                    this.documentOffsetX = 0,
                    this.documentOffsetY = 0,
                    this.previousBreakpoint = "",
                    this.breakpoint = ""
            }
            ,
            KeyframeComparison: function (e, t) {
                return e.start < t.start ? -1 : e.start > t.start ? 1 : 0
            }
        };
        e.exports = i
    },
    "994ed4525077fdddceaa": function (e, t, s) {
        "use strict";
        let i = ["borderRadius", "bottom", "fontSize", "fontWeight", "height", "left", "lineHeight", "marginBottom", "marginLeft", "marginRight", "marginTop", "maxHeight", "maxWidth", "opacity", "paddingBottom", "paddingLeft", "paddingRight", "paddingTop", "right", "top", "width", "zIndex", "strokeDashoffset"];
        i.push(...i.map((e => e.replace(/[A-Z]/g, (e => "-" + e.toLowerCase())))));
        e.exports = {
            transformAttributes: ["x", "y", "z", "scale", "scaleX", "scaleY", "rotation", "rotationX", "rotationY", "rotationZ"],
            cssAttributes: i,
            domAttributes: ["scrollLeft", "scrollTop", "scrollBy", "scrollTo", "currentTime"],
            suffixFreeAttributes: ["opacity", "z-index", "font-weight", "zIndex", "fontWeight", "scrollLeft", "scrollTop", "scrollBy", "scrollTo", "currentTime"]
        }
    },
    "9cc3a9f5ec9061a4d1a9": function (e, t, s) {
        "use strict";
        const i = s("39aeb258553c81991b0a");
        e.exports = class extends i {
            constructor(...e) {
                super(...e);
                const t = e[0];
                this.initialValue = new Float32Array(t),
                    this.target = new Float32Array(t),
                    this.current = new Float32Array(t),
                    this.previousValue = new Float32Array(t)
            }
            update(e, t, s) {
                for (let i = 0, r = this.target.length; i < r; i++)
                    this.target[i] = e[0][i] + t * (e[1][i] - e[0][i]),
                        this.previousValue[i] = this.current[i],
                        this.current[i] += (this.target[i] - this.current[i]) * s;
                let i = this.delta(this.current, this.target);
                return i < this.epsilon && (this.current = new Float32Array(this.target),
                    i = 0),
                    i > this.epsilon || 0 === i && this.previousValue.some(((e, t) => e !== this.current[t]))
            }
            reconcile(e, t) {
                return this.initialValue.forEach(((t, s) => this.initialValue[s] = e[0][s])),
                    this.update(e, t, 1)
            }
            needsUpdate() {
                return this.delta(this.current, this.target) > this.epsilon
            }
            delta(e, t) {
                let s = 0;
                for (let i = 0, r = e.length; i < r; i++)
                    s += Math.abs(e[i] - t[i]);
                return s
            }
            calculateEpsilon(e, t) {
                this.epsilon = e.epsilon || .05
            }
            set(e) {
                throw "ArrayTargetValue does not implement a `set` method. Subclasses must overwrite"
            }
            unset(e) {
                throw "ArrayTargetValue does not implement an `unset` method. Subclasses must overwrite"
            }
        }
    },
    "9e08e93dc9dedf1786ad": function (e, t, s) {
        "use strict";
        const { update: i, draw: r } = s("643f8602ceadf2dad513");
        e.exports = {
            beforeCreate() {
                document.body._animInfo && (this.anim = document.body._animInfo.group.anim)
            },
            mounted() {
                this.scrollContainer = this.el.querySelector(".scroll-container"),
                    this.itemContainer = this.el.querySelector(".item-container"),
                    this.onScrollMeasure = this.onScrollMeasure.bind(this),
                    this.scrollContainer.addEventListener("scroll", this.onScrollMeasure),
                    this.onScroll = this.onScroll.bind(this),
                    this.setCurrentIndex = this.setCurrentIndex.bind(this),
                    this.cacheSizeInfo = this.cacheSizeInfo.bind(this),
                    this.animatingScrollTo = !1,
                    this.closestIndex = this.currentIndex,
                    this.cacheSizeInfo();
                const e = this.currentIndex > this.maxIndex ? this.maxIndex : this.currentIndex;
                this.scrollContainer.scrollTo({
                    left: this.itemOffsets[e],
                    behavior: "instant"
                }),
                    this.scrollLeft = this.scrollContainer.scrollLeft,
                    this.setCurrentIndex(),
                    this.scrollContainer.addEventListener("scroll", this.onScroll)
            },
            onScrollMeasure() {
                i((() => this.scrollLeft = this.scrollContainer.scrollLeft))
            },
            onScroll(e) {
                this.lastInteractionEvent = {
                    type: "swipe",
                    target: e.target,
                    srcElement: e.srcElement
                },
                    r((() => {
                        if (this.animatingScrollTo) {
                            const e = this.closest(this.scrollLeft, this.itemOffsets)
                                , t = this.itemOffsets.findIndex((t => t === e));
                            if (this.closestIndex !== t) {
                                const e = this._items[t];
                                this.trigger(this.model.Events.ITEM_CHANGE_OCCURRED, {
                                    gallery: this,
                                    current: e
                                }),
                                    this.closestIndex = t
                            }
                        }
                        clearTimeout(this.timer),
                            this.timer = setTimeout(this.setCurrentIndex, 200)
                    }
                    ))
            },
            closest: (e, t) => t.reduce(((t, s) => {
                if (null === s)
                    return t;
                const i = Math.abs(t - e)
                    , r = Math.abs(s - e);
                return i === r ? t > s ? t : s : r < i ? s : t
            }
            )),
            setCurrentIndex() {
                this.animatingScrollTo && (this.animatingScrollTo = !1);
                const e = this.closest(this.scrollLeft, this.itemOffsets);
                let t = this.itemOffsets.findIndex((t => t === e));
                if (t === this.currentIndex)
                    return;
                this.currentIndex = t;
                const s = this._items[this.currentIndex];
                this.closestIndex !== t && (this.trigger(this.model.Events.ITEM_CHANGE_INITIATED, {
                    gallery: this,
                    next: s
                }),
                    this.trigger(this.model.Events.ITEM_CHANGE_OCCURRED, {
                        gallery: this,
                        current: s
                    })),
                    this.trigger(this.model.Events.ITEM_CHANGE_COMPLETED, {
                        gallery: this,
                        current: s
                    }),
                    this.closestIndex = t
            },
            animateToItem(e) {
                if (this.currentIndex === e)
                    return;
                e > this.maxIndex && (e = this.maxIndex);
                if (this.scrollLeft === this.scrollWidth && e > this.currentIndex)
                    return;
                const t = this._items[e];
                if (void 0 === t)
                    return;
                const s = this.itemOffsets[e];
                return void 0 !== s ? this.model.PrefersReducedMotion ? (this.scrollContainer.removeEventListener("scroll", this.onScroll),
                    this.trigger(this.model.Events.ITEM_CHANGE_INITIATED, {
                        gallery: this,
                        next: t
                    }),
                    this.scrollContainer.scrollTo({
                        left: s,
                        behavior: "instant"
                    }),
                    this.onScrollMeasure(),
                    this.trigger(this.model.Events.ITEM_CHANGE_OCCURRED, {
                        gallery: this,
                        current: t
                    }),
                    this.trigger(this.model.Events.ITEM_CHANGE_COMPLETED, {
                        gallery: this,
                        current: t
                    }),
                    this.currentIndex = e,
                    void i((() => this.scrollContainer.addEventListener("scroll", this.onScroll)))) : void (this.model.duration && this.anim ? this.animateWithAnim(e, s) : (this.animatingScrollTo = !0,
                        this.trigger(this.model.Events.ITEM_CHANGE_INITIATED, {
                            gallery: this,
                            next: t
                        }),
                        this.scrollContainer.scrollTo({
                            left: s,
                            behavior: "smooth"
                        }))) : void 0
            },
            animateWithAnim(e, t) {
                if (this.galleryTl)
                    return;
                const s = this.scrollLeft
                    , r = t
                    , n = this._items[e];
                this.scrollContainer.removeEventListener("scroll", this.onScroll),
                    this.trigger(this.model.Events.ITEM_CHANGE_INITIATED, {
                        gallery: this,
                        next: n
                    });
                const a = () => {
                    this.scrollContainer.style["scroll-snap-type"] = "none"
                }
                    , o = () => {
                        this.currentIndex = e,
                            this.scrollContainer.style["scroll-snap-type"] = "x mandatory",
                            i((() => this.scrollContainer.addEventListener("scroll", this.onScroll))),
                            this.galleryTl && this.galleryTl.remove().then((() => this.galleryTl = null)),
                            this.trigger(this.model.Events.ITEM_CHANGE_COMPLETED, {
                                gallery: this,
                                current: n
                            })
                    }
                    ;
                this.galleryTl = this.anim.createTimeGroup(),
                    this.kf = this.galleryTl.addKeyframe(this.scrollContainer, {
                        start: 0,
                        end: this.model.duration,
                        scrollLeft: [s, r],
                        easeFunction: "easeInOutQuad"
                    }),
                    this.galleryTl.addEvent(this.scrollContainer, {
                        start: 0,
                        onEvent: () => {
                            a()
                        }
                    }),
                    this.galleryTl.addEvent(this.scrollContainer, {
                        start: this.galleryTl.duration / 2,
                        onEvent: () => {
                            this.trigger(this.model.Events.ITEM_CHANGE_OCCURRED, {
                                gallery: this,
                                current: n
                            }),
                                this.closestIndex = e
                        }
                    }),
                    this.galleryTl.addEvent(this.scrollContainer, {
                        start: this.galleryTl.duration,
                        onEvent: () => {
                            o()
                        }
                    }),
                    this.galleryTl.play()
            },
            cacheSizeInfo() {
                this.model.Scroll.ClientWidthCssVar && this.el.style.setProperty("--document-client-width", `${document.documentElement.clientWidth}px`);
                let e = getComputedStyle(this.itemContainer);
                this.contentWidth = parseFloat(e.width),
                    this.contentPadding = parseFloat(e.paddingInlineStart);
                let t = this.model.IsRTL ? -1 : 1;
                this.scrollWidth = (this.scrollContainer.scrollWidth - this.scrollContainer.clientWidth) * t,
                    this.scrollContainerWidth = this.scrollContainer.offsetWidth,
                    this.fitsPerfectly = !1,
                    this.maxIndex = null,
                    this.itemOffsets = [];
                let s = 0;
                this._items.forEach(((e, t) => {
                    let i, r = this.model.IsRTL ? e.el.offsetLeft + e.el.offsetWidth : e.el.offsetLeft;
                    0 === t && (s = r);
                    if ("center" === getComputedStyle(e.el).scrollSnapAlign) {
                        let t = e.el.offsetWidth / 2;
                        i = Math.floor(e.el.offsetLeft - this.scrollContainerWidth / 2 + t)
                    } else
                        i = Math.floor(r - s);
                    Math.abs(i) >= Math.abs(this.scrollWidth) && (null === this.maxIndex ? (this.maxIndex = t,
                        Math.abs(i) === Math.abs(this.scrollWidth) && (this.fitsPerfectly = !0),
                        i = this.scrollWidth) : i = null),
                        this.itemOffsets.push(i)
                }
                )),
                    null === this.maxIndex && (this.maxIndex = this._items.length - 1)
            },
            onResizeImmediate() {
                this.scrollContainer.removeEventListener("scroll", this.onScroll),
                    this.cacheSizeInfo()
            },
            onResizeDebounced() {
                this.scrollContainer.addEventListener("scroll", this.onScroll);
                const e = null !== this.itemOffsets[this.currentIndex] ? this.itemOffsets[this.currentIndex] : this.itemOffsets[this.maxIndex];
                this.scrollLeft !== e && this.scrollContainer.scrollTo({
                    left: e,
                    behavior: "instant"
                }),
                    null === this.itemOffsets[this.currentIndex] && this.setCurrentIndex()
            },
            destroy() {
                this.scrollContainer.removeEventListener("scroll", this.onScrollMeasure),
                    this.scrollContainer.removeEventListener("scroll", this.onScroll),
                    this.galleryTl && this.galleryTl.remove().then((() => this.galleryTl = null))
            }
        }
    },
    "9f16083eefb91be55d49": function (e, t, s) {
        "use strict";
        e.exports = {
            lerp: function (e, t, s) {
                return t + (s - t) * e
            },
            map: function (e, t, s, i, r) {
                return i + (r - i) * (e - t) / (s - t)
            },
            mapClamp: function (e, t, s, i, r) {
                var n = i + (r - i) * (e - t) / (s - t);
                return Math.max(i, Math.min(r, n))
            },
            norm: function (e, t, s) {
                return (e - t) / (s - t)
            },
            clamp: function (e, t, s) {
                return Math.max(t, Math.min(s, e))
            },
            randFloat: function (e, t) {
                return Math.random() * (t - e) + e
            },
            randInt: function (e, t) {
                return Math.floor(Math.random() * (t - e) + e)
            }
        }
    },
    "9f538df5cbd300034b4a": function (e, t, s) {
        "use strict";
        e.exports = function (e) {
            return "string" == typeof e ? "true" === (e = e.toLowerCase()) : e
        }
    },
    a5a89c99980108890e7d: function (e, t, s) {
        "use strict";
        e.exports = function (e) {
            return e.startsWith("--") ? e : e.replace(/[A-Z]/g, (e => "-" + e.toLowerCase()))
        }
    },
    a61dc59095bfbff0d3c6: function (e, t, s) {
        "use strict";
        e.exports = {
            beforeCreate() {
                this.selections = {
                    initiated: {
                        current: null,
                        previous: null
                    },
                    occurred: {
                        current: null,
                        previous: null
                    },
                    completed: {
                        current: null,
                        previous: null
                    }
                }
            },
            onItemChangeInitiated(e) {
                this.selections.initiated.previous = this.selections.initiated.current,
                    this.selections.initiated.current = this.selections.initiated.next,
                    this.selections.initiated.next = e.next
            },
            onItemChangeOccurred(e) {
                this.selections.occurred.previous = e.previous = this.selections.occurred.current,
                    this.selections.occurred.current = e.current
            },
            onItemChangeCompleted(e) {
                this.selections.completed.previous = e.previous = this.selections.completed.current,
                    this.selections.completed.current = e.current
            }
        }
    },
    aab28004b466a1070d73: function (e, t, s) {
        "use strict";
        e.exports = {
            version: "3.9.0-1",
            major: "3.x",
            majorMinor: "3.9"
        }
    },
    aea6f3d91a4cc299d9b4: function (e, t) {
        e.exports = function (e, t, s) {
            var i = s[0]
                , r = s[1]
                , n = s[2];
            return e[0] = t[0] * i,
                e[1] = t[1] * i,
                e[2] = t[2] * i,
                e[3] = t[3] * i,
                e[4] = t[4] * r,
                e[5] = t[5] * r,
                e[6] = t[6] * r,
                e[7] = t[7] * r,
                e[8] = t[8] * n,
                e[9] = t[9] * n,
                e[10] = t[10] * n,
                e[11] = t[11] * n,
                e[12] = t[12],
                e[13] = t[13],
                e[14] = t[14],
                e[15] = t[15],
                e
        }
    },
    af382f3e1bf23538688f: function (e, t, s) {
        "use strict";
        const i = s("9cc3a9f5ec9061a4d1a9");
        e.exports = class extends i {
            set(e) {
                const t = `rgba(${Math.round(this.current[0])},${Math.round(this.current[1])},${Math.round(this.current[2])},${this.current[3]})`;
                e.setProperty(this.key, t)
            }
            unset(e) {
                e.removeProperty(this.key)
            }
        }
    },
    b1010bb8596a690f6a6d: function (e, t, s) {
        "use strict";
        const i = s("46f963b8a5ded44fa936").EventEmitterMicro
            , r = {};
        "undefined" != typeof window && (r.draw = s("643f8602ceadf2dad513").draw,
            r.cancelDraw = s("643f8602ceadf2dad513").cancelDraw);
        e.exports = class extends i {
            constructor(e) {
                super(),
                    this.index = e.index,
                    this.el = e.el,
                    this._x = 0,
                    this._y = 0,
                    this._opacity = 0,
                    this._width = 0,
                    this._height = 0,
                    this._zIndex = 0,
                    this.id = this.el.getAttribute("id"),
                    this.analyticsId = this.el.getAttribute("data-analytics-gallery-item-id") || this.el.getAttribute("id"),
                    this.applyDraw = this.applyDraw.bind(this),
                    this.measure()
            }
            measure() {
                const e = getComputedStyle(this.el);
                this._width = this.el.clientWidth,
                    this._height = this.el.clientHeight,
                    this._zIndex = parseInt(e.getPropertyValue("z-index")),
                    this._opacity = parseFloat(e.getPropertyValue("opacity"))
            }
            select() {
                this.el.classList.add("current"),
                    this.trigger("select", this)
            }
            deselect() {
                this.el.classList.remove("current"),
                    this.trigger("deselect", this)
            }
            progress(e) { }
            needsRedraw() {
                r.cancelDraw(this.applyDraw),
                    r.draw(this.applyDraw)
            }
            applyDraw() {
                this.el.style.zIndex = this._zIndex,
                    this.el.style.opacity = this._opacity,
                    this.el.style.transform = `translate(${this._x}px, ${this._y}px)`
            }
            get height() {
                return this._height
            }
            set height(e) {
                this._height = e,
                    this.needsRedraw()
            }
            get width() {
                return this._width
            }
            set width(e) {
                this._width = e,
                    this.needsRedraw()
            }
            get x() {
                return this._x
            }
            set x(e) {
                this._x = e,
                    this.needsRedraw()
            }
            get y() {
                return this._y
            }
            set y(e) {
                this._y = e,
                    this.needsRedraw()
            }
            get opacity() {
                return this._opacity
            }
            set opacity(e) {
                this._opacity = e,
                    this.needsRedraw()
            }
            get zIndex() {
                return this._zIndex
            }
            set zIndex(e) {
                this._zIndex = e,
                    this.needsRedraw()
            }
        }
    },
    b1b54fda55d55b085a91: function (e, t, s) {
        "use strict";
        var i = s("400af10f339f8153252b");
        e.exports = i.requestAnimationFrame("update")
    },
    b23c99662162beb9c062: function (e, t, s) {
        "use strict";
        e.exports = function (e, t) {
            let s;
            s = e instanceof NodeList ? e : [].concat(e),
                t = Array.isArray(t) ? t : [].concat(t),
                s.forEach((e => {
                    t.forEach((t => {
                        e.removeAttribute(t)
                    }
                    ))
                }
                ))
        }
    },
    b46715e63faabef25d39: function (e, t, s) {
        "use strict";
        var i = s("400af10f339f8153252b");
        e.exports = i.cancelAnimationFrame("update")
    },
    b55c0f5884bf1cc132ef: function (e, t, s) {
        "use strict";
        const i = s("989c00b8245eaf938b3f")
            , r = s("39aeb258553c81991b0a")
            , n = s("4269d288c5872aead05c")
            , a = s("bb45c58f791247a8a9c1")
            , o = s("15c893bd59a646709848")
            , h = s("03243fd55587e43b0fe3")
            , l = s("18d16f538f13a0657dbb")
            , c = s("0d9f864dc47753042dcb")
            , u = s("560dbdf6128482b8ed1e")
            , d = s("d35b9865f96cbe4e7165")
            , m = {};
        "undefined" != typeof window && (m.update = s("b1b54fda55d55b085a91"),
            m.external = s("c0b82ca4b04f1c978dd2"),
            m.draw = s("79e704c653d520f6b44b"));
        const { transformAttributes: f, cssAttributes: p, domAttributes: b } = s("994ed4525077fdddceaa")
            , _ = s("af382f3e1bf23538688f")
            , g = s("785589ecd0724a5b74a3")
            , E = s("cfd109711faf8f086428")
            , y = Math.PI / 180
            , v = {
                create: s("23ab6b4fcd6206e09cd4"),
                rotateX: s("521debc7189810b4b872"),
                rotateY: s("bdd9092138f00bf60265"),
                rotateZ: s("d8d76d52bf8954874fa8"),
                scale: s("aea6f3d91a4cc299d9b4")
            };
        e.exports = class extends u {
            constructor(e, t) {
                super(),
                    this._events.draw = [],
                    this.uuid = c(),
                    this.group = e,
                    this.element = t,
                    this._ownerIsElement = this.element instanceof Element,
                    this._ownerIsElement ? this.friendlyName = this.element.tagName + "." + Array.from(this.element.classList).join(".") : this.friendlyName = this.element.friendlyName || this.uuid,
                    this.element._animInfo = this.element._animInfo || new a(e, this),
                    this.element._animInfo.controller = this,
                    this.element._animInfo.group = this.group,
                    this.element._animInfo.controllers.push(this),
                    this.tweenProps = this.element._animInfo.tweenProps,
                    this.eventObject = new n(this),
                    this.needsStyleUpdate = !1,
                    this.needsClassUpdate = !1,
                    this.elementMetrics = this.group.metrics.add(this.element),
                    this.attributes = [],
                    this.cssAttributes = [],
                    this.domAttributes = [],
                    this.keyframes = {},
                    this._allKeyframes = [],
                    this._activeKeyframes = [],
                    this.keyframesRequiringDispatch = [],
                    this.updateCachedValuesFromElement(),
                    this.boundsMin = 0,
                    this.boundsMax = 0,
                    this.mat2d = new Float32Array(6),
                    this.mat4 = v.create(),
                    this.needsWrite = !0,
                    this.onDOMWriteImp = this._ownerIsElement ? this.onDOMWriteForElement : this.onDOMWriteForObject
            }
            destroy() {
                if (this.element._animInfo) {
                    this.element._animInfo.controller === this && (this.element._animInfo.controller = null);
                    let e = this.element._animInfo.controllers.indexOf(this);
                    if (-1 !== e && this.element._animInfo.controllers.splice(e, 1),
                        0 === this.element._animInfo.controllers.length)
                        this.element._animInfo = null;
                    else {
                        let e = this.element._animInfo.controllers.find((e => e.group !== e.group.anim.tweenGroup));
                        e && (this.element._animInfo.controller = e,
                            this.element._animInfo.group = e.group)
                    }
                }
                this.eventObject.controller = null,
                    this.eventObject.element = null,
                    this.eventObject.keyframe = null,
                    this.eventObject.tweenProps = null,
                    this.eventObject = null,
                    this.elementMetrics = null,
                    this.group = null,
                    this.keyframesRequiringDispatch = null;
                for (let e = 0; e < this._allKeyframes.length; e++)
                    this._allKeyframes[e].destroy();
                this._allKeyframes = null,
                    this._activeKeyframes = null,
                    this.attributes = null,
                    this.keyframes = null,
                    this.element = null,
                    this.tweenProps = null,
                    this.destroyed = !0,
                    super.destroy()
            }
            remove() {
                return this.group && this.group.removeKeyframeController(this)
            }
            updateCachedValuesFromElement() {
                if (!this._ownerIsElement)
                    return;
                const e = this.getTargetComputedStyle(!0);
                let t = new DOMMatrix(e.getPropertyValue("transform"))
                    , s = d(t)
                    , n = i.KeyframeDefaults.epsilon
                    , a = !1;
                ["x", "y", "z"].forEach(((e, t) => {
                    this.tweenProps[e] = new r(s.translation[t], n, a, e)
                }
                )),
                    this.tweenProps.rotation = new r(s.rotation[2], n, a, "rotation"),
                    ["rotationX", "rotationY", "rotationZ"].forEach(((e, t) => {
                        this.tweenProps[e] = new r(s.rotation[t], n, a, e)
                    }
                    )),
                    this.tweenProps.scale = new r(s.scale[0], n, a, "scale"),
                    ["scaleX", "scaleY", "scaleZ"].forEach(((e, t) => {
                        this.tweenProps[e] = new r(s.scale[t], n, a, e)
                    }
                    ))
            }
            addKeyframe(e) {
                let t = h(e);
                if (!t)
                    throw new Error("AnimSystem Cannot create keyframe for from options `" + e + "`");
                let s = new t(this, e);
                return s.parseOptions(e),
                    s.id = this._allKeyframes.length,
                    this._allKeyframes.push(s),
                    s
            }
            needsUpdate() {
                for (let e = 0, t = this.attributes.length; e < t; e++) {
                    let t = this.attributes[e];
                    if (this.tweenProps[t].needsUpdate())
                        return !0
                }
                return !1
            }
            updateLocalProgress(e) {
                for (let t = 0, s = this.attributes.length; t < s; t++) {
                    let s = this.attributes[t]
                        , i = this.keyframes[this.attributes[t]];
                    if (1 === i.length) {
                        i[0].updateLocalProgress(e);
                        continue
                    }
                    let r = this.getNearestKeyframeForAttribute(s, e);
                    r && r.updateLocalProgress(e)
                }
            }
            reconcile() {
                for (let e = 0, t = this.attributes.length; e < t; e++) {
                    let t = this.attributes[e]
                        , s = this.getNearestKeyframeForAttribute(t, this.group.position.local);
                    s.updateLocalProgress(this.group.position.local),
                        s.snapAtCreation && s.reconcile(t)
                }
            }
            determineActiveKeyframes(e) {
                e = e || l(Array.from(document.documentElement.classList));
                let t = this._activeKeyframes
                    , s = this.attributes
                    , i = {};
                this._activeKeyframes = [],
                    this.attributes = [],
                    this.keyframes = {};
                for (let t = 0; t < this._allKeyframes.length; t++) {
                    let s = this._allKeyframes[t];
                    if (s.markedForRemoval || s.hidden || !s.setEnabled(e))
                        for (let e in s.animValues)
                            this.tweenProps[e].isActive = s.preserveState,
                                s.preserveState && (i[e] = !0);
                    else {
                        this._activeKeyframes.push(s);
                        for (let e in s.animValues)
                            this.keyframes[e] = this.keyframes[e] || [],
                                this.keyframes[e].push(s),
                                -1 === this.attributes.indexOf(e) && (i[e] = !0,
                                    this.attributes.push(e),
                                    this.tweenProps[e].isActive = !0)
                    }
                }
                this.attributes.forEach((e => this.tweenProps[e].isActive = !0)),
                    this.cssAttributes = this.attributes.filter((e => p.includes(e) || e.startsWith("--"))).map((e => this.tweenProps[e])),
                    this.domAttributes = this.attributes.filter((e => b.includes(e))).map((e => this.tweenProps[e]));
                let r = t.filter((e => -1 === this._activeKeyframes.indexOf(e)));
                if (0 === r.length)
                    return;
                let n = s.filter((e => -1 === this.attributes.indexOf(e) && !i.hasOwnProperty(e)));
                if (0 !== n.length)
                    if (this.needsWrite = !0,
                        this._ownerIsElement)
                        m.external((() => {
                            let e = n.some((e => f.includes(e)))
                                , t = e && Object.keys(i).some((e => f.includes(e)));
                            e && !t && this.element.style.removeProperty("transform");
                            for (let e = 0, t = n.length; e < t; ++e) {
                                let t = n[e]
                                    , s = this.tweenProps[t]
                                    , i = s.isActive ? s.target : s.initialValue;
                                if (s.current = s.target = i,
                                    !s.isActive)
                                    switch (!0) {
                                        case s instanceof _:
                                        case s instanceof g:
                                            s.unset(this.element.style);
                                            break;
                                        case s instanceof E:
                                            s.unset(s.applyToStyle ? this.element.style : this.element)
                                    }
                            }
                            for (let e = 0, t = r.length; e < t; ++e) {
                                let t = r[e];
                                t instanceof o && !t.preserveState && t._unapply()
                            }
                        }
                        ), !0);
                    else
                        for (let e = 0, t = n.length; e < t; ++e) {
                            let t = this.tweenProps[n[e]];
                            t.current = t.target,
                                t.isActive = !1
                        }
            }
            onDOMRead(e) {
                this.updateLocalProgress(e);
                for (let t = 0, s = this.attributes.length; t < s; t++) {
                    let s = this.attributes[t]
                        , i = this.getNearestKeyframeForAttribute(s, e);
                    i && i.onDOMRead(s) && (this.needsWrite = !0)
                }
            }
            onDOMWrite() {
                (this.needsWrite || this.needsClassUpdate || this.needsStyleUpdate) && (this.needsWrite = !1,
                    this.onDOMWriteImp(),
                    this.handleEventDispatch())
            }
            onDOMWriteForObject() {
                for (let e = 0, t = this.attributes.length; e < t; e++) {
                    let t = this.attributes[e];
                    this.element[t] = this.tweenProps[t].current
                }
            }
            onDOMWriteForElement(e = this.element.style) {
                this.handleStyleTransform(e);
                for (let t = 0, s = this.cssAttributes.length; t < s; t++)
                    this.cssAttributes[t].set(e);
                for (let e = 0, t = this.domAttributes.length; e < t; e++)
                    this.domAttributes[e].set(this.element);
                if (this.needsStyleUpdate) {
                    for (let e in this.tweenProps.targetStyles)
                        null !== this.tweenProps.targetStyles[e] && (this.element.style[e] = this.tweenProps.targetStyles[e]),
                            this.tweenProps.targetStyles[e] = null;
                    this.needsStyleUpdate = !1
                }
                this.needsClassUpdate && (this.tweenProps.targetClasses.add.length > 0 && this.element.classList.add.apply(this.element.classList, this.tweenProps.targetClasses.add),
                    this.tweenProps.targetClasses.remove.length > 0 && this.element.classList.remove.apply(this.element.classList, this.tweenProps.targetClasses.remove),
                    this.tweenProps.targetClasses.add.length = 0,
                    this.tweenProps.targetClasses.remove.length = 0,
                    this.needsClassUpdate = !1)
            }
            handleStyleTransform(e = this.element.style) {
                let t = this.tweenProps;
                if (t.z.isActive || t.rotationX.isActive || t.rotationY.isActive) {
                    const s = this.mat4;
                    s[0] = 1,
                        s[1] = 0,
                        s[2] = 0,
                        s[3] = 0,
                        s[4] = 0,
                        s[5] = 1,
                        s[6] = 0,
                        s[7] = 0,
                        s[8] = 0,
                        s[9] = 0,
                        s[10] = 1,
                        s[11] = 0,
                        s[12] = 0,
                        s[13] = 0,
                        s[14] = 0,
                        s[15] = 1;
                    const i = t.x.current
                        , r = t.y.current
                        , n = t.z.current;
                    if (s[12] = s[0] * i + s[4] * r + s[8] * n + s[12],
                        s[13] = s[1] * i + s[5] * r + s[9] * n + s[13],
                        s[14] = s[2] * i + s[6] * r + s[10] * n + s[14],
                        s[15] = s[3] * i + s[7] * r + s[11] * n + s[15],
                        0 !== t.rotation.current || 0 !== t.rotationZ.current) {
                        const e = (t.rotation.current || t.rotationZ.current) * y;
                        v.rotateZ(s, s, e)
                    }
                    if (0 !== t.rotationX.current) {
                        const e = t.rotationX.current * y;
                        v.rotateX(s, s, e)
                    }
                    if (0 !== t.rotationY.current) {
                        const e = t.rotationY.current * y;
                        v.rotateY(s, s, e)
                    }
                    1 === t.scale.current && 1 === t.scaleX.current && 1 === t.scaleY.current || v.scale(s, s, [t.scale.current, t.scale.current, 1]),
                        e.transform = "matrix3d(" + s[0] + "," + s[1] + "," + s[2] + "," + s[3] + "," + s[4] + "," + s[5] + "," + s[6] + "," + s[7] + "," + s[8] + "," + s[9] + "," + s[10] + "," + s[11] + "," + s[12] + "," + s[13] + "," + s[14] + "," + s[15] + ")"
                } else if (t.x.isActive || t.y.isActive || t.rotation.isActive || t.rotationZ.isActive || t.scale.isActive || t.scaleX.isActive || t.scaleY.isActive) {
                    const s = this.mat2d;
                    s[0] = 1,
                        s[1] = 0,
                        s[2] = 0,
                        s[3] = 1,
                        s[4] = 0,
                        s[5] = 0;
                    const i = t.x.current
                        , r = t.y.current
                        , n = s[0]
                        , a = s[1]
                        , o = s[2]
                        , h = s[3]
                        , l = s[4]
                        , c = s[5];
                    if (s[0] = n,
                        s[1] = a,
                        s[2] = o,
                        s[3] = h,
                        s[4] = n * i + o * r + l,
                        s[5] = a * i + h * r + c,
                        0 !== t.rotation.current || 0 !== t.rotationZ.current) {
                        const e = (t.rotation.current || t.rotationZ.current) * y
                            , i = s[0]
                            , r = s[1]
                            , n = s[2]
                            , a = s[3]
                            , o = s[4]
                            , h = s[5]
                            , l = Math.sin(e)
                            , c = Math.cos(e);
                        s[0] = i * c + n * l,
                            s[1] = r * c + a * l,
                            s[2] = i * -l + n * c,
                            s[3] = r * -l + a * c,
                            s[4] = o,
                            s[5] = h
                    }
                    t.scaleX.isActive || t.scaleY.isActive ? (s[0] = s[0] * t.scaleX.current,
                        s[1] = s[1] * t.scaleX.current,
                        s[2] = s[2] * t.scaleY.current,
                        s[3] = s[3] * t.scaleY.current) : (s[0] = s[0] * t.scale.current,
                            s[1] = s[1] * t.scale.current,
                            s[2] = s[2] * t.scale.current,
                            s[3] = s[3] * t.scale.current),
                        e.transform = "matrix(" + s[0] + ", " + s[1] + ", " + s[2] + ", " + s[3] + ", " + s[4] + ", " + s[5] + ")"
                }
            }
            handleEventDispatch() {
                if (0 !== this.keyframesRequiringDispatch.length) {
                    for (let e = 0, t = this.keyframesRequiringDispatch.length; e < t; e++) {
                        let t = this.keyframesRequiringDispatch[e];
                        t.needsEventDispatch = !1,
                            this.eventObject.keyframe = t,
                            this.eventObject.pageMetrics = i.pageMetrics,
                            this.eventObject.event = t.event,
                            this.trigger(t.event, this.eventObject)
                    }
                    this.keyframesRequiringDispatch.length = 0
                }
                if (0 !== this._events.draw.length) {
                    this.eventObject.keyframe = null,
                        this.eventObject.event = "draw";
                    for (let e = this._events.draw.length - 1; e >= 0; e--)
                        this._events.draw[e](this.eventObject)
                }
            }
            updateAnimationConstraints() {
                for (let e = 0, t = this._activeKeyframes.length; e < t; e++)
                    this._activeKeyframes[e].evaluateConstraints();
                this.attributes.forEach((e => {
                    1 !== this.keyframes[e].length && this.keyframes[e].sort(i.KeyframeComparison)
                }
                )),
                    this.updateDeferredPropertyValues()
            }
            refreshMetrics() {
                let e = new Set([this.element]);
                this._allKeyframes.forEach((t => t.anchors.forEach((t => e.add(t))))),
                    this.group.metrics.refreshCollection(e),
                    this.group.keyframesDirty = !0
            }
            getTargetComputedStyle(e = !1) {
                return this._ownerIsElement ? ((e || void 0 === this.group.computedStyleCache[this.uuid]) && (this.group.computedStyleCache[this.uuid] = getComputedStyle(this.element)),
                    this.group.computedStyleCache[this.uuid]) : null
            }
            updateDeferredPropertyValues() {
                for (let e = 0, t = this.attributes.length; e < t; e++) {
                    let t = this.attributes[e]
                        , s = this.keyframes[t];
                    if (!(s[0].keyframeType > i.KeyframeTypes.InterpolationForward))
                        for (let e = 0, i = s.length; e < i; e++) {
                            let r = s[e];
                            null === r.jsonProps[t][0] && (0 === e ? r.jsonProps[t][0] = r.animValues[t][0] = this.tweenProps[t].current : r.animValues[t][0] = s[e - 1].animValues[t][1]),
                                null === r.jsonProps[t][1] && (r.animValues[t][1] = e === i - 1 ? this.tweenProps[t].current : s[e + 1].animValues[t][0]),
                                r.snapAtCreation && (r.jsonProps[t][0] = r.animValues[t][0],
                                    r.jsonProps[t][1] = r.animValues[t][1])
                        }
                }
            }
            getBounds(e) {
                this.boundsMin = Number.MAX_VALUE,
                    this.boundsMax = -Number.MAX_VALUE;
                for (let t = 0, s = this.attributes.length; t < s; t++) {
                    let s = this.keyframes[this.attributes[t]];
                    for (let t = 0; t < s.length; t++) {
                        let i = s[t];
                        this.boundsMin = Math.min(i.start, this.boundsMin),
                            this.boundsMax = Math.max(i.end, this.boundsMax),
                            e.min = Math.min(i.start, e.min),
                            e.max = Math.max(i.end, e.max)
                    }
                }
            }
            getNearestKeyframeForAttribute(e, t) {
                t = void 0 !== t ? t : this.group.position.local;
                let s = null
                    , i = Number.POSITIVE_INFINITY
                    , r = this.keyframes[e];
                if (void 0 === r)
                    return null;
                let n = r.length;
                if (0 === n)
                    return null;
                if (1 === n)
                    return r[0];
                for (let e = 0; e < n; e++) {
                    let n = r[e];
                    if (n.isInRange(t)) {
                        s = n;
                        break
                    }
                    let a = Math.min(Math.abs(t - n.start), Math.abs(t - n.end));
                    a < i && (i = a,
                        s = n)
                }
                return s
            }
            getAllKeyframesForAttribute(e) {
                return this.keyframes[e]
            }
            updateKeyframe(e, t) {
                e.parseOptions(t),
                    e.evaluateConstraints(),
                    this.group.keyframesDirty = !0,
                    m.update((() => {
                        this.trigger(i.EVENTS.ON_KEYFRAME_UPDATED, e),
                            this.group.trigger(i.EVENTS.ON_KEYFRAME_UPDATED, e)
                    }
                    ), !0)
            }
            removeKeyframe(e) {
                return e.destroyed || e.controller !== this ? Promise.resolve(null) : (e.markedForRemoval = !0,
                    this.group.keyframesDirty = !0,
                    new Promise((t => {
                        this.group.rafEmitter.executor.eventEmitter.once("before:draw", (() => {
                            t(e),
                                e.destroy();
                            let s = this._allKeyframes.indexOf(e);
                            -1 !== s && this._allKeyframes.splice(s, 1)
                        }
                        ))
                    }
                    )))
            }
            updateAnimation(e, t) {
                return this.group.gui && console.warn("KeyframeController.updateAnimation(keyframe,props) has been deprecated. Please use updateKeyframe(keyframe,props)"),
                    this.updateKeyframe(e, t)
            }
        }
    },
    b74d3590f93927623dc3: function (e, t, s) {
        "use strict";
        e.exports = class {
        }
    },
    bb45c58f791247a8a9c1: function (e, t, s) {
        "use strict";
        const i = s("b74d3590f93927623dc3");
        e.exports = class {
            constructor(e, t, s = !1) {
                this.isGroup = s,
                    this.group = e,
                    this.controller = t,
                    this.controllers = [],
                    this.tweenProps = new i
            }
        }
    },
    bdd9092138f00bf60265: function (e, t) {
        e.exports = function (e, t, s) {
            var i = Math.sin(s)
                , r = Math.cos(s)
                , n = t[0]
                , a = t[1]
                , o = t[2]
                , h = t[3]
                , l = t[8]
                , c = t[9]
                , u = t[10]
                , d = t[11];
            t !== e && (e[4] = t[4],
                e[5] = t[5],
                e[6] = t[6],
                e[7] = t[7],
                e[12] = t[12],
                e[13] = t[13],
                e[14] = t[14],
                e[15] = t[15]);
            return e[0] = n * r - l * i,
                e[1] = a * r - c * i,
                e[2] = o * r - u * i,
                e[3] = h * r - d * i,
                e[8] = n * i + l * r,
                e[9] = a * i + c * r,
                e[10] = o * i + u * r,
                e[11] = h * i + d * r,
                e
        }
    },
    c0b82ca4b04f1c978dd2: function (e, t, s) {
        "use strict";
        var i = s("400af10f339f8153252b");
        e.exports = i.requestAnimationFrame("external")
    },
    c33087e37c32de2ef66c: function (e, t, s) {
        "use strict";
        e.exports = {
            majorVersionNumber: "3.x"
        }
    },
    c356674424719f1c4ee0: function (e, t) {
        e.exports = require("@marcom/ac-analytics")
    },
    c48bc5d95a63efd7e6a1: function (e, t, s) {
        "use strict";
        e.exports = {
            selectors: ["input", "select", "textarea", "button", "optgroup", "option", "menuitem", "fieldset", "object", "a[href]", "[tabindex]", "[contenteditable]"].join(","),
            nodeName: {
                INPUT: "input",
                SELECT: "select",
                TEXTAREA: "textarea",
                BUTTON: "button",
                OPTGROUP: "optgroup",
                OPTION: "option",
                MENUITEM: "menuitem",
                FIELDSET: "fieldset",
                OBJECT: "object",
                A: "a"
            }
        }
    },
    c49cdc2e741b4b837384: function (e, t, s) {
        "use strict";
        e.exports = {
            SharedInstance: s("dca30fed7fd9c7c08aec")
        }
    },
    ce0741ce214e86f46f2f: function (e, t, s) {
        "use strict";
        const i = s("989c00b8245eaf938b3f");
        class r {
            constructor(e, t) {
                this._index = 0,
                    this.keyframe = e,
                    t && (this.name = t)
            }
            get start() {
                return this.keyframe.jsonProps.start
            }
            set index(e) {
                this._index = e
            }
            get index() {
                return this._index
            }
        }
        e.exports = class {
            constructor(e) {
                this.timeGroup = e,
                    this.chapters = [],
                    this.chapterNames = {},
                    this.currentChapter = null,
                    this.tween = null,
                    this.destroyed = !1
            }
            destroy() {
                this.destroyed = !0,
                    this.tween && !this.tween.destroyed && this.tween.remove(),
                    this.tween = null
            }
            addChapter(e) {
                const { position: t, name: s } = e;
                if (void 0 === t)
                    throw ReferenceError("Cannot add chapter without target position.");
                e._impIsFirst || 0 !== this.chapters.length || this.addChapter({
                    position: 0,
                    _impIsFirst: !0
                });
                let i = this.timeGroup.addKeyframe(this, {
                    start: t,
                    end: t,
                    event: "Chapter"
                });
                this.timeGroup.forceUpdate({
                    waitForNextFrame: !1,
                    silent: !0
                });
                const n = new r(i, s);
                if (this.chapters.push(n),
                    s) {
                    if (this.chapterNames.hasOwnProperty(s))
                        throw ReferenceError(`Duplicate chapter name assigned - "${s}" is already in use`);
                    this.chapterNames[s] = n
                }
                return this.chapters.sort(((e, t) => e.start - t.start)).forEach(((e, t) => e.index = t)),
                    this.currentChapter = this.currentChapter || this.chapters[0],
                    n
            }
            playToChapter(e) {
                let t;
                if (e.hasOwnProperty("index"))
                    t = this.chapters[e.index];
                else {
                    if (!e.hasOwnProperty("name"))
                        throw ReferenceError("Cannot play to chapter without target index or name");
                    t = this.chapterNames[e.name]
                }
                if (!t || this.currentChapter === t && !0 !== e.force)
                    return;
                let s = e.ease || "easeInOutCubic";
                this.tween && this.tween.controller && (this.tween.remove(),
                    s = e.ease || "easeOutQuint"),
                    this.timeGroup.timeScale(e.timeScale || 1);
                const r = void 0 !== e.duration ? e.duration : this.getDurationToChapter(t)
                    , n = this.timeGroup.time()
                    , a = t.start;
                let o = !1;
                return this.tween = this.timeGroup.anim.addTween({
                    time: n
                }, {
                    easeFunction: s,
                    duration: r,
                    time: [n, a],
                    onStart: () => {
                        this.destroyed || this.timeGroup.trigger(i.EVENTS.ON_CHAPTER_INITIATED, {
                            player: this,
                            next: t
                        })
                    }
                    ,
                    onDraw: e => {
                        if (this.destroyed)
                            return;
                        let s = e.tweenProps.time.current;
                        this.timeGroup.time(s),
                            e.keyframe.curvedT > .5 && !o && (o = !0,
                                this.currentIndex = t.index,
                                this.currentChapter = t,
                                this.timeGroup.trigger(i.EVENTS.ON_CHAPTER_OCCURRED, {
                                    player: this,
                                    current: t
                                }))
                    }
                    ,
                    onComplete: e => {
                        this.destroyed || (this.timeGroup.time(e.tweenProps.time.current),
                            this.timeGroup.trigger(i.EVENTS.ON_CHAPTER_COMPLETED, {
                                player: this,
                                current: t
                            }),
                            this.timeGroup.paused(!0),
                            this.tween = null)
                    }
                }),
                    this.tween
            }
            getDurationToChapter(e) {
                const t = this.chapters[e.index - 1] || this.chapters[e.index + 1];
                return Math.abs(t.start - e.start)
            }
        }
    },
    cfd109711faf8f086428: function (e, t, s) {
        "use strict";
        const i = s("9cc3a9f5ec9061a4d1a9")
            , r = s("5b76680fc1adea3ac4fd");
        e.exports = class extends i {
            constructor(e, t, s, i, n, a, o) {
                super(r.parseExpression(null, e), t, s, i, n, a),
                    this.applyToStyle = o,
                    this.pathStrings = r.getPathStrings(e)
            }
            update(e, t, s) {
                if (e[0].length !== e[1].length)
                    throw new Error(`Path length mismatch. Start/end paths must must contain the same number of points. Start value: \r ${r.reconstructPath(e[0], this.pathStrings)}`);
                return super.update(e, t, s)
            }
            set(e) {
                const t = r.reconstructPath(this.current, this.pathStrings);
                this.applyToStyle ? e.setProperty(this.key, t) : e.setAttribute("d", t)
            }
            unset(e) {
                if (this.applyToStyle)
                    e.removeProperty(this.key);
                else {
                    const t = r.reconstructPath(this.initialValue, this.pathStrings);
                    e.setAttribute("d", t)
                }
            }
        }
    },
    d2b3e852b7aa959c38b0: function (e, t, s) {
        "use strict";
        e.exports = {
            mounted() {
                const e = this._items[this.wrappedIndex(this.currentIndex)]
                    , t = this;
                this.trigger(this.model.Events.ITEM_CHANGE_INITIATED, {
                    gallery: t,
                    next: e
                }),
                    this.trigger(this.model.Events.ITEM_CHANGE_OCCURRED, {
                        gallery: t,
                        current: e
                    }),
                    this.trigger(this.model.Events.ITEM_CHANGE_COMPLETED, {
                        gallery: t,
                        current: e
                    })
            }
        }
    },
    d2ce555fcd25f5983b83: function (e, t, s) {
        "use strict";
        const i = 1e-5
            , r = Math.abs;
        class n {
            constructor(e, t, s, i) {
                this.cp = new Float32Array(6),
                    this.cp[0] = 3 * e,
                    this.cp[1] = 3 * (s - e) - this.cp[0],
                    this.cp[2] = 1 - this.cp[0] - this.cp[1],
                    this.cp[3] = 3 * t,
                    this.cp[4] = 3 * (i - t) - this.cp[3],
                    this.cp[5] = 1 - this.cp[3] - this.cp[4]
            }
            sampleCurveX(e) {
                return ((this.cp[2] * e + this.cp[1]) * e + this.cp[0]) * e
            }
            sampleCurveY(e) {
                return ((this.cp[5] * e + this.cp[4]) * e + this.cp[3]) * e
            }
            sampleCurveDerivativeX(e) {
                return (3 * this.cp[2] * e + 2 * this.cp[1]) * e + this.cp[0]
            }
            solveCurveX(e) {
                var t, s, n, a, o, h;
                for (n = e,
                    h = 0; h < 5; h++) {
                    if (a = this.sampleCurveX(n) - e,
                        r(a) < i)
                        return n;
                    if (o = this.sampleCurveDerivativeX(n),
                        r(o) < i)
                        break;
                    n -= a / o
                }
                if ((n = e) < (t = 0))
                    return t;
                if (n > (s = 1))
                    return s;
                for (; t < s;) {
                    if (a = this.sampleCurveX(n),
                        r(a - e) < i)
                        return n;
                    e > a ? t = n : s = n,
                        n = .5 * (s - t) + t
                }
                return n
            }
            solve(e) {
                return this.sampleCurveY(this.solveCurveX(e))
            }
        }
        const a = /\d*\.?\d+/g;
        n.fromCSSString = function (e) {
            let t = e.match(a);
            if (4 !== t.length)
                throw `UnitBezier could not convert ${e} to cubic-bezier`;
            let s = t.map(Number)
                , i = new n(s[0], s[1], s[2], s[3]);
            return i.solve.bind(i)
        }
            ,
            e.exports = n
    },
    d35b9865f96cbe4e7165: function (e, t, s) {
        "use strict";
        "undefined" != typeof window && (window.DOMMatrix = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix);
        const i = 180 / Math.PI
            , r = e => Math.round(1e6 * e) / 1e6;
        function n(e) {
            return Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2])
        }
        function a(e, t) {
            return 0 === t ? Array.from(e) : [e[0] / t, e[1] / t, e[2] / t]
        }
        function o(e, t) {
            return e[0] * t[0] + e[1] * t[1] + e[2] * t[2]
        }
        function h(e, t, s, i) {
            return [e[0] * s + t[0] * i, e[1] * s + t[1] * i, e[2] * s + t[2] * i]
        }
        function l(e) {
            const t = new Float32Array(4)
                , s = new Float32Array(3)
                , l = new Float32Array(3)
                , c = new Float32Array(3);
            c[0] = e[3][0],
                c[1] = e[3][1],
                c[2] = e[3][2];
            const u = new Array(3);
            for (let t = 0; t < 3; t++)
                u[t] = e[t].slice(0, 3);
            s[0] = n(u[0]),
                u[0] = a(u[0], s[0]),
                l[0] = o(u[0], u[1]),
                u[1] = h(u[1], u[0], 1, -l[0]),
                s[1] = n(u[1]),
                u[1] = a(u[1], s[1]),
                l[0] /= s[1],
                l[1] = o(u[0], u[2]),
                u[2] = h(u[2], u[0], 1, -l[1]),
                l[2] = o(u[1], u[2]),
                u[2] = h(u[2], u[1], 1, -l[2]),
                s[2] = n(u[2]),
                u[2] = a(u[2], s[2]),
                l[1] /= s[2],
                l[2] /= s[2];
            const d = (m = u[1],
                f = u[2],
                [m[1] * f[2] - m[2] * f[1], m[2] * f[0] - m[0] * f[2], m[0] * f[1] - m[1] * f[0]]);
            var m, f;
            if (o(u[0], d) < 0)
                for (let e = 0; e < 3; e++)
                    s[e] *= -1,
                        u[e][0] *= -1,
                        u[e][1] *= -1,
                        u[e][2] *= -1;
            let p;
            return t[0] = .5 * Math.sqrt(Math.max(1 + u[0][0] - u[1][1] - u[2][2], 0)),
                t[1] = .5 * Math.sqrt(Math.max(1 - u[0][0] + u[1][1] - u[2][2], 0)),
                t[2] = .5 * Math.sqrt(Math.max(1 - u[0][0] - u[1][1] + u[2][2], 0)),
                t[3] = .5 * Math.sqrt(Math.max(1 + u[0][0] + u[1][1] + u[2][2], 0)),
                u[2][1] > u[1][2] && (t[0] = -t[0]),
                u[0][2] > u[2][0] && (t[1] = -t[1]),
                u[1][0] > u[0][1] && (t[2] = -t[2]),
                p = t[0] < .001 && t[0] >= 0 && t[1] < .001 && t[1] >= 0 ? [0, 0, r(180 * Math.atan2(u[0][1], u[0][0]) / Math.PI)] : function (e) {
                    const [t, s, n, a] = e
                        , o = t * t
                        , h = s * s
                        , l = n * n
                        , c = t * s + n * a
                        , u = a * a + o + h + l;
                    return c > .49999 * u ? [0, 2 * Math.atan2(t, a) * i, 90] : c < -.49999 * u ? [0, -2 * Math.atan2(t, a) * i, -90] : [r(Math.atan2(2 * t * a - 2 * s * n, 1 - 2 * o - 2 * l) * i), r(Math.atan2(2 * s * a - 2 * t * n, 1 - 2 * h - 2 * l) * i), r(Math.asin(2 * t * s + 2 * n * a) * i)]
                }(t),
            {
                translation: c,
                rotation: p,
                eulerRotation: p,
                scale: [r(s[0]), r(s[1]), r(s[2])]
            }
        }
        e.exports = function (e) {
            e instanceof Element && (e = String(getComputedStyle(e).transform).trim());
            let t = new DOMMatrix(e);
            const s = new Array(4);
            for (let e = 1; e < 5; e++) {
                const i = s[e - 1] = new Float32Array(4);
                for (let s = 1; s < 5; s++)
                    i[s - 1] = t[`m${e}${s}`]
            }
            return l(s)
        }
    },
    d3f9001a19144a83c3b0: function (e, t, s) {
        "use strict";
        e.exports = {
            itemsCreated() {
                if (!this.model.InitialIndexFromHashLink.Enabled || !this._items)
                    return;
                const e = location.hash.slice(1);
                if (!e)
                    return;
                const t = this._items.findIndex((({ id: t }) => t === e));
                t > -1 && (this.currentIndex = t,
                    this.model.InitialIndexFromHashLink.ScrollReset && this._resetHorizontalScrollPosition())
            },
            _resetHorizontalScrollPosition(e) {
                const t = e || this.el;
                0 !== t.scrollLeft ? t.scrollLeft = 0 : t !== document.body && this._resetHorizontalScrollPosition(t.parentNode)
            }
        }
    },
    d6a5a2f53980230fe9aa: function (e, t, s) {
        "use strict";
        const i = s("989c00b8245eaf938b3f")
            , r = (e, t) => null == e ? t : e;
        class n {
            constructor(e) {
                this.top = 0,
                    this.bottom = 0,
                    this.left = 0,
                    this.right = 0,
                    this.height = 0,
                    this.width = 0
            }
            toString() {
                return `top:${this.top}, bottom:${this.bottom}, left:${this.left}, right:${this.right}, height:${this.height}, width:${this.width}`
            }
            toObject() {
                return {
                    top: this.top,
                    bottom: this.bottom,
                    left: this.left,
                    right: this.right,
                    height: this.height,
                    width: this.width
                }
            }
        }
        e.exports = class {
            constructor() {
                this.clear()
            }
            clear() {
                this._metrics = new WeakMap
            }
            destroy() {
                this._metrics = null
            }
            add(e) {
                let t = this._metrics.get(e);
                if (t)
                    return t;
                let s = new n(e);
                return this._metrics.set(e, s),
                    this._refreshMetrics(e, s)
            }
            get(e) {
                return this._metrics.get(e)
            }
            refreshCollection(e) {
                e.forEach((e => this._refreshMetrics(e, null)))
            }
            refreshMetrics(e) {
                return this._refreshMetrics(e)
            }
            _refreshMetrics(e, t) {
                if (t = t || this._metrics.get(e),
                    !(e instanceof Element))
                    return t.width = r(e.width, 0),
                        t.height = r(e.height, 0),
                        t.top = r(e.top, r(e.y, 0)),
                        t.left = r(e.left, r(e.x, 0)),
                        t.right = t.left + t.width,
                        t.bottom = t.top + t.height,
                        t;
                if (void 0 === e.offsetWidth) {
                    let s = e.getBoundingClientRect();
                    return t.width = s.width,
                        t.height = s.height,
                        t.top = i.pageMetrics.scrollY + s.top,
                        t.left = i.pageMetrics.scrollX + s.left,
                        t.right = t.left + t.width,
                        t.bottom = t.top + t.height,
                        t
                }
                t.width = e.offsetWidth,
                    t.height = e.offsetHeight,
                    t.top = i.pageMetrics.documentOffsetY,
                    t.left = i.pageMetrics.documentOffsetX;
                let s = e;
                for (; s;)
                    t.top += s.offsetTop,
                        t.left += s.offsetLeft,
                        s = s.offsetParent;
                return t.right = t.left + t.width,
                    t.bottom = t.top + t.height,
                    t
            }
        }
    },
    d7756d5b864d1ed059fc: function (e, t, s) {
        "use strict";
        var i = s("b23c99662162beb9c062")
            , r = s("7eb918e382e2c586283f")
            , n = "data-original-"
            , a = "tabindex"
            , o = function (e, t) {
                var s = e.getAttribute(n + t);
                null !== s && ("" === s ? i(e, t) : e.setAttribute(t, s),
                    i(e, n + t))
            };
        e.exports = function (e) {
            o(e, a),
                o(e, r.HIDDEN);
            for (var t = e.querySelectorAll(`[${n + a}]`), s = t.length; s--;)
                o(t[s], a)
        }
    },
    d8d76d52bf8954874fa8: function (e, t) {
        e.exports = function (e, t, s) {
            var i = Math.sin(s)
                , r = Math.cos(s)
                , n = t[0]
                , a = t[1]
                , o = t[2]
                , h = t[3]
                , l = t[4]
                , c = t[5]
                , u = t[6]
                , d = t[7];
            t !== e && (e[8] = t[8],
                e[9] = t[9],
                e[10] = t[10],
                e[11] = t[11],
                e[12] = t[12],
                e[13] = t[13],
                e[14] = t[14],
                e[15] = t[15]);
            return e[0] = n * r + l * i,
                e[1] = a * r + c * i,
                e[2] = o * r + u * i,
                e[3] = h * r + d * i,
                e[4] = l * r - n * i,
                e[5] = c * r - a * i,
                e[6] = u * r - o * i,
                e[7] = d * r - h * i,
                e
        }
    },
    d96e6e5c9ee0a7b049a0: function (e, t, s) {
        "use strict";
        e.exports = new class {
            constructor() {
                this.linear = function (e) {
                    return e
                }
                    ,
                    this.easeInQuad = function (e) {
                        return e * e
                    }
                    ,
                    this.easeOutQuad = function (e) {
                        return e * (2 - e)
                    }
                    ,
                    this.easeInOutQuad = function (e) {
                        return e < .5 ? 2 * e * e : (4 - 2 * e) * e - 1
                    }
                    ,
                    this.easeInSin = function (e) {
                        return 1 + Math.sin(Math.PI / 2 * e - Math.PI / 2)
                    }
                    ,
                    this.easeOutSin = function (e) {
                        return Math.sin(Math.PI / 2 * e)
                    }
                    ,
                    this.easeInOutSin = function (e) {
                        return (1 + Math.sin(Math.PI * e - Math.PI / 2)) / 2
                    }
                    ,
                    this.easeInElastic = function (e) {
                        return 0 === e ? e : (.04 - .04 / e) * Math.sin(25 * e) + 1
                    }
                    ,
                    this.easeOutElastic = function (e) {
                        return .04 * e / --e * Math.sin(25 * e)
                    }
                    ,
                    this.easeInOutElastic = function (e) {
                        return (e -= .5) < 0 ? (.02 + .01 / e) * Math.sin(50 * e) : (.02 - .01 / e) * Math.sin(50 * e) + 1
                    }
                    ,
                    this.easeOutBack = function (e) {
                        return (e -= 1) * e * (2.70158 * e + 1.70158) + 1
                    }
                    ,
                    this.easeInCubic = function (e) {
                        return e * e * e
                    }
                    ,
                    this.easeOutCubic = function (e) {
                        return --e * e * e + 1
                    }
                    ,
                    this.easeInOutCubic = function (e) {
                        return e < .5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1
                    }
                    ,
                    this.easeInQuart = function (e) {
                        return e * e * e * e
                    }
                    ,
                    this.easeOutQuart = function (e) {
                        return 1 - --e * e * e * e
                    }
                    ,
                    this.easeInOutQuart = function (e) {
                        return e < .5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e
                    }
                    ,
                    this.easeInQuint = function (e) {
                        return e * e * e * e * e
                    }
                    ,
                    this.easeOutQuint = function (e) {
                        return 1 + --e * e * e * e * e
                    }
                    ,
                    this.easeInOutQuint = function (e) {
                        return e < .5 ? 16 * e * e * e * e * e : 1 + 16 * --e * e * e * e * e
                    }
            }
        }
    },
    db7326be7d957be81041: function (e, t, s) {
        "use strict";
        var i = s("e74bcc866cf53833f3c4");
        e.exports = function e(t, s, r) {
            s = s || document.body;
            for (var n = t, a = t; n = n.previousElementSibling;)
                i(n, r);
            for (; a = a.nextElementSibling;)
                i(a, r);
            t.parentElement && t.parentElement !== s && e(t.parentElement, s, r)
        }
    },
    dca30fed7fd9c7c08aec: function (e, t, s) {
        "use strict";
        var i, r = "undefined" != typeof window ? window : {}, n = "SharedInstance", a = r.AC, o = (i = {},
        {
            get: function (e, t) {
                var s = null;
                return i[e] && i[e][t] && (s = i[e][t]),
                    s
            },
            set: function (e, t, s) {
                return i[e] || (i[e] = {}),
                    i[e][t] = "function" == typeof s ? new s : s,
                    i[e][t]
            },
            share: function (e, t, s) {
                var i = this.get(e, t);
                return i || (i = this.set(e, t, s)),
                    i
            },
            remove: function (e, t) {
                var s = typeof t;
                if ("string" !== s && "number" !== s)
                    i[e] && (i[e] = null);
                else {
                    if (!i[e] || !i[e][t])
                        return;
                    i[e][t] = null
                }
            }
        });
        a || (a = r.AC = {}),
            a[n] || (a[n] = o),
            e.exports = a[n]
    },
    dd8a834e9813b42e1f7c: function (e, t, s) {
        "use strict";
        function i() {
            this._createElements(),
                this._bindEvents()
        }
        var r = i.prototype;
        r._bindEvents = function () {
            this._onResize = this._resize.bind(this)
        }
            ,
            r._createElements = function () {
                if ("undefined" != typeof document && !this.span) {
                    this.span = document.createElement("span");
                    var e = this.span.style;
                    if (e.visibility = "hidden",
                        e.position = "absolute",
                        e.top = "0",
                        e.zIndex = "-1",
                        this.span.innerHTML = "&nbsp;",
                        !window.ResizeObserver) {
                        this.iframe = document.createElement("iframe");
                        var t = this.iframe.style;
                        t.position = "absolute",
                            t.top = "0",
                            t.left = "0",
                            t.width = "100%",
                            t.height = "100%",
                            this.span.appendChild(this.iframe)
                    }
                    document.body.appendChild(this.span)
                }
            }
            ,
            r.detect = function (e) {
                this._createElements(),
                    this.originalSize = e || 17,
                    this.currentSize = parseFloat(window.getComputedStyle(this.span)["font-size"]),
                    this.currentSize > this.originalSize && this._onResize(),
                    this.isDetecting || (window.ResizeObserver ? (this.resizeObserver = new ResizeObserver(this._onResize),
                        this.resizeObserver.observe(this.span)) : this.iframe.contentWindow.addEventListener("resize", this._onResize),
                        this.isDetecting = !0)
            }
            ,
            r._resize = function () {
                this.currentSize = parseFloat(window.getComputedStyle(this.span)["font-size"]),
                    this.originalSize < this.currentSize ? document.documentElement.classList.add("text-zoom") : document.documentElement.classList.remove("text-zoom"),
                    window.dispatchEvent(new Event("resize")),
                    window.dispatchEvent(new CustomEvent("resize:text-zoom", {
                        detail: this
                    }))
            }
            ,
            r.getScale = function () {
                return this.currentSize / this.originalSize
            }
            ,
            r.remove = function () {
                this.isDetecting && (this.resizeObserver && this.resizeObserver.unobserve(this.span),
                    this.iframe && this.iframe.contentWindow.removeEventListener("resize", this._onResize),
                    this.isDetecting = !1)
            }
            ,
            r.destroy = function () {
                this.remove(),
                    this.span && this.span.parentElement && this.span.parentElement.removeChild(this.span),
                    this.span = null,
                    this.iframe = null,
                    this.resizeObserver = null
            }
            ,
            e.exports = new i
    },
    e14a2dca4d4e530ff166: function (e, t, s) {
        "use strict";
        const i = s("100c9fff68a57610a178")
            , r = s("989c00b8245eaf938b3f")
            , n = s("39aeb258553c81991b0a");
        class a extends i {
            constructor(e, t) {
                super(e, t),
                    this.keyframeType = r.KeyframeTypes.Event,
                    this.isApplied = !1,
                    this.hasDuration = !1,
                    this.isCurrentlyInRange = !1
            }
            parseOptions(e) {
                e.x = void 0,
                    e.y = void 0,
                    e.scale = void 0,
                    e.scaleX = void 0,
                    e.scaleY = void 0,
                    e.rotation = void 0,
                    e.style = void 0,
                    e.cssClass = void 0,
                    e.rotation = void 0,
                    e.opacity = void 0,
                    e.hold = void 0,
                    this.event = e.event,
                    this.animValues[this.event] = [0, 0],
                    void 0 === this.controller.tweenProps[this.event] && (this.controller.tweenProps[this.event] = new n(0, 1, !1, this.event)),
                    super.parseOptions(e),
                    this.keyframeType = r.KeyframeTypes.Event
            }
            updateLocalProgress(e) {
                if (this.hasDuration) {
                    let t = this.isCurrentlyInRange
                        , s = e >= this.start && e <= this.end;
                    if (t === s)
                        return;
                    return this.isCurrentlyInRange = s,
                        void (s && !t ? this._trigger(this.event + ":enter") : t && !s && this._trigger(this.event + ":exit"))
                }
                !this.isApplied && e >= this.start ? (this.isApplied = !0,
                    this._trigger(this.event)) : this.isApplied && e < this.start && (this.isApplied = !1,
                        this._trigger(this.event + ":reverse"))
            }
            _trigger(e) {
                this.controller.eventObject.event = e,
                    this.controller.eventObject.keyframe = this,
                    this.controller.trigger(e, this.controller.eventObject)
            }
            evaluateConstraints() {
                super.evaluateConstraints(),
                    this.hasDuration = this.start !== this.end
            }
            reset(e) {
                this.isApplied = !1,
                    this.isCurrentlyInRange = !1,
                    super.reset(e)
            }
            onDOMRead(e) { }
            reconcile(e) { }
            evaluateInterpolationConstraints() { }
        }
        a.DATA_ATTRIBUTE = "data-anim-event",
            e.exports = a
    },
    e3837ecd848b3434334b: function (e, t, s) {
        "use strict";
        e.exports = {
            BACKSPACE: 8,
            TAB: 9,
            ENTER: 13,
            SHIFT: 16,
            CONTROL: 17,
            ALT: 18,
            COMMAND: 91,
            CAPSLOCK: 20,
            ESCAPE: 27,
            PAGE_UP: 33,
            PAGE_DOWN: 34,
            END: 35,
            HOME: 36,
            ARROW_LEFT: 37,
            ARROW_UP: 38,
            ARROW_RIGHT: 39,
            ARROW_DOWN: 40,
            DELETE: 46,
            ZERO: 48,
            ONE: 49,
            TWO: 50,
            THREE: 51,
            FOUR: 52,
            FIVE: 53,
            SIX: 54,
            SEVEN: 55,
            EIGHT: 56,
            NINE: 57,
            A: 65,
            B: 66,
            C: 67,
            D: 68,
            E: 69,
            F: 70,
            G: 71,
            H: 72,
            I: 73,
            J: 74,
            K: 75,
            L: 76,
            M: 77,
            N: 78,
            O: 79,
            P: 80,
            Q: 81,
            R: 82,
            S: 83,
            T: 84,
            U: 85,
            V: 86,
            W: 87,
            X: 88,
            Y: 89,
            Z: 90,
            NUMPAD_ZERO: 96,
            NUMPAD_ONE: 97,
            NUMPAD_TWO: 98,
            NUMPAD_THREE: 99,
            NUMPAD_FOUR: 100,
            NUMPAD_FIVE: 101,
            NUMPAD_SIX: 102,
            NUMPAD_SEVEN: 103,
            NUMPAD_EIGHT: 104,
            NUMPAD_NINE: 105,
            NUMPAD_ASTERISK: 106,
            NUMPAD_PLUS: 107,
            NUMPAD_DASH: 109,
            NUMPAD_DOT: 110,
            NUMPAD_SLASH: 111,
            NUMPAD_EQUALS: 187,
            TICK: 192,
            LEFT_BRACKET: 219,
            RIGHT_BRACKET: 221,
            BACKSLASH: 220,
            SEMICOLON: 186,
            APOSTRAPHE: 222,
            APOSTROPHE: 222,
            SPACEBAR: 32,
            CLEAR: 12,
            COMMA: 188,
            DOT: 190,
            SLASH: 191
        }
    },
    e67e3b0b6b5440e9e2a9: function (e, t, s) {
        "use strict";
        var i = s("75103bc080a6d9841271")
            , r = s("764ef685b080ee8b2e05")
            , n = s("9f538df5cbd300034b4a")
            , a = s("46f963b8a5ded44fa936").EventEmitterMicro
            , o = a.prototype
            , h = s("7eb918e382e2c586283f")
            , l = s("512c98a4a2ff451f5315")
            , c = [h.BUSY, h.CHECKED, h.DISABLED, h.EXPANDED, h.HIDDEN, h.INVALID, h.PRESSED, h.SELECTED]
            , u = function (e, t) {
                a.call(this),
                    this._options = t || {},
                    this._selector = t.selector || ".navitem",
                    this._allowMultiSelection = t.multiSelection || !1;
                var s = c.indexOf(t.state) > -1 ? t.state : h.SELECTED;
                this.el = e,
                    this._navItems = e.querySelectorAll(this._selector),
                    this._navItems = Array.prototype.slice.call(this._navItems),
                    this._state = s,
                    this._navKeys = {},
                    this.selectOption = this.selectOption.bind(this),
                    this._handleKeyDown = this._handleKeyDown.bind(this),
                    this._setup()
            };
        u.ONSELECT = "onSelect",
            u.ONFOCUS = "onFocus";
        var d = u.prototype = Object.create(o);
        d._setup = function () {
            for (var e = [l.ARROW_DOWN, l.ARROW_RIGHT], t = [l.ARROW_UP, l.ARROW_LEFT], s = [l.ENTER, l.SPACEBAR], i = 0; i < e.length; i++)
                this.addNavkey(e[i], this._arrowDown.bind(this, !0)),
                    this.addNavkey(t[i], this._arrowDown.bind(this, null)),
                    this.addNavkey(s[i], this.selectOption);
            this._setupNavItems()
        }
            ,
            d._setupNavItems = function () {
                if (this._navItems.length) {
                    for (var e = 0; e < this._navItems.length; e++)
                        this._setTabbingByIndex(e);
                    void 0 !== this.focusedNavItemIndex && void 0 !== this.selectedNavitemIndex || this.setSelectedItemByIndex(0, !0)
                }
            }
            ,
            d._setTabbingByIndex = function (e) {
                var t = this._navItems[e];
                n(t.getAttribute(this._state)) && (this.focusedNavItemIndex = e,
                    this.selectedNavitemIndex = e),
                    n(t.getAttribute(h.DISABLED)) ? i(t) : r(t)
            }
            ,
            d.start = function () {
                this._navItems.length < 1 || (this.el.addEventListener("keydown", this._handleKeyDown),
                    this.el.addEventListener("click", this.selectOption))
            }
            ,
            d.stop = function () {
                this.el.removeEventListener("keydown", this._handleKeyDown),
                    this.el.removeEventListener("click", this.selectOption)
            }
            ,
            d._handleKeyDown = function (e) {
                if (e.ctrlKey || e.altKey || e.metaKey)
                    return !0;
                this._navKeys[e.keyCode] && this._navKeys[e.keyCode](e)
            }
            ,
            d._arrowDown = function (e, t, s) {
                t.preventDefault(),
                    this.previousNavItemIndex = this.focusedNavItemIndex,
                    this.focusedNavItemIndex = this._calculateIndex(e, this.focusedNavItemIndex),
                    this._navItems[this.focusedNavItemIndex].focus(),
                    s || this.trigger(u.ONFOCUS, {
                        event: t,
                        index: this.focusedNavItemIndex,
                        el: this._navItems[this.focusedNavItemIndex]
                    })
            }
            ,
            d.selectOption = function (e, t) {
                e.preventDefault();
                var s = this._navItems.indexOf(document.activeElement);
                s > -1 && document.activeElement !== this._navItems[this.focusedNavItemIndex] && (this.focusedNavItemIndex = s),
                    this._allowMultiSelection ? this._toggleState() : (this._navItems[this.selectedNavitemIndex].setAttribute(this._state, "false"),
                        this._navItems[this.focusedNavItemIndex].setAttribute(this._state, "true")),
                    this.selectedNavitemIndex = this.focusedNavItemIndex,
                    t || this.trigger(u.ONSELECT, {
                        event: e,
                        index: this.selectedNavitemIndex,
                        el: this._navItems[this.selectedNavitemIndex]
                    })
            }
            ,
            d._toggleState = function () {
                var e = this._navItems[this.focusedNavItemIndex].getAttribute(this._state);
                n(e) ? this._navItems[this.focusedNavItemIndex].setAttribute(this._state, "false") : this._navItems[this.focusedNavItemIndex].setAttribute(this._state, "true")
            }
            ,
            d._calculateIndex = function (e, t) {
                var s = t;
                if (!0 === e) {
                    if (s = ++s >= this._navItems.length ? 0 : s,
                        !n(this._navItems[s].getAttribute(h.DISABLED)) || this._navItems[s].hasAttribute("disabled"))
                        return s
                } else if (s = --s < 0 ? this._navItems.length - 1 : s,
                    !n(this._navItems[s].getAttribute(h.DISABLED)) || this._navItems[s].hasAttribute("disabled"))
                    return s;
                return this._calculateIndex(e, s)
            }
            ,
            d.updateNavItems = function () {
                var e = this.el.querySelectorAll(this._selector);
                this._navItems = Array.prototype.slice.call(e)
            }
            ,
            d.addNavItem = function (e) {
                e && e.nodeType && this._navItems.indexOf(e) < 0 && (n(e.getAttribute(h.DISABLED)) || r(e),
                    this._navItems.push(e))
            }
            ,
            d.setSelectedItemByIndex = function (e, t) {
                this._allowMultiSelection || isNaN(this.selectedNavitemIndex) || this._navItems[this.selectedNavitemIndex].setAttribute(this._state, "false"),
                    this.focusedNavItemIndex = e,
                    this.selectedNavitemIndex = e,
                    this._navItems[this.selectedNavitemIndex].setAttribute(this._state, "true"),
                    t || this.trigger(u.ONSELECT, {
                        event: null,
                        index: this.focusedNavItemIndex,
                        el: this._navItems[this.focusedNavItemIndex]
                    })
            }
            ,
            d.getSelectedItem = function () {
                return this._navItems[this.selectedNavitemIndex]
            }
            ,
            d.getFocusedItem = function (e) {
                return this._navItems[this.focusedNavItemIndex]
            }
            ,
            d.addNavkey = function (e, t) {
                "function" == typeof t && "number" == typeof e ? this._navKeys[e] = t : console.warn("incorrect types arguments were passed")
            }
            ,
            d.removeNavkey = function (e) {
                delete this._navKeys[e]
            }
            ,
            d.destroy = function () {
                for (var e in o.destroy.call(this),
                    this.stop(),
                    this.el = null,
                    this._options = null,
                    this._selector = null,
                    this.focusedNavItemIndex = null,
                    this.selectedNavitemIndex = null,
                    this._navItems = null,
                    this._state = null,
                    this.selectOption = null,
                    this._handleKeyDown = null,
                    this._navKeys)
                    this._navKeys.hasOwnProperty(e) && this.removeNavkey(e);
                this._navKeys = null
            }
            ,
            e.exports = u
    },
    e71bbc5c417c8a0b8ee5: function (e, t, s) {
        "use strict";
        const i = s("46f963b8a5ded44fa936").EventEmitterMicro
            , r = {
                create: s("68938e58d748d4e25763"),
                update: s("b1b54fda55d55b085a91"),
                draw: s("79e704c653d520f6b44b")
            }
            , n = () => { }
            ;
        let a = 0;
        e.exports = class extends i {
            constructor(e) {
                super(),
                    this.el = e.el,
                    this.gum = e.gum,
                    this.componentName = e.componentName,
                    this._keyframeController = null
            }
            destroy() {
                this.el = null,
                    this.gum = null,
                    this._keyframeController = null,
                    super.destroy()
            }
            addKeyframe(e) {
                const t = e.el || this.el;
                return (e.group || this.anim).addKeyframe(t, e)
            }
            addDiscreteEvent(e) {
                e.event = e.event || "Generic-Event-Name-" + a++;
                let t = void 0 !== e.end && e.end !== e.start;
                const s = this.addKeyframe(e);
                return t ? (e.onEnterOnce && s.controller.once(e.event + ":enter", e.onEnterOnce),
                    e.onExitOnce && s.controller.once(e.event + ":exit", e.onExitOnce),
                    e.onEnter && s.controller.on(e.event + ":enter", e.onEnter),
                    e.onExit && s.controller.on(e.event + ":exit", e.onExit)) : (e.onEventOnce && s.controller.once(e.event, e.onEventOnce),
                        e.onEventReverseOnce && s.controller.once(e.event + ":reverse", e.onEventReverseOnce),
                        e.onEvent && s.controller.on(e.event, e.onEvent),
                        e.onEventReverse && s.controller.on(e.event + ":reverse", e.onEventReverse)),
                    s
            }
            addRAFLoop(e) {
                let t = ["start", "end"];
                if (!t.every((t => e.hasOwnProperty(t))))
                    return void console.log("BubbleGum.BaseComponent::addRAFLoop required options are missing: " + t.join(" "));
                const s = new r.create;
                s.on("update", e.onUpdate || n),
                    s.on("draw", e.onDraw || n),
                    s.on("draw", (() => s.run()));
                const { onEnter: i, onExit: a } = e;
                return e.onEnter = () => {
                    s.run(),
                        i && i()
                }
                    ,
                    e.onExit = () => {
                        s.cancel(),
                            a && a()
                    }
                    ,
                    this.addDiscreteEvent(e)
            }
            addContinuousEvent(e) {
                e.onDraw || console.log("BubbleGum.BaseComponent::addContinuousEvent required option `onDraw` is missing. Consider using a regular keyframe if you do not need a callback"),
                    e.event = e.event || "Generic-Event-Name-" + a++;
                let t = this.addKeyframe(e);
                return t.controller.on(e.event, e.onDraw),
                    t
            }
            mounted() { }
            onResizeImmediate(e) { }
            onResizeDebounced(e) { }
            onBreakpointChange(e) { }
            get anim() {
                return this.gum.anim
            }
            get keyframeController() {
                return this._keyframeController || (this._keyframeController = this.anim.getControllerForTarget(this.el))
            }
            get pageMetrics() {
                return this.anim.model.pageMetrics
            }
        }
    },
    e74bcc866cf53833f3c4: function (e, t, s) {
        "use strict";
        var i = s("7eb918e382e2c586283f")
            , r = s("eea0135b10d234f8ac5a")
            , n = "data-original-"
            , a = "tabindex"
            , o = function (e, t) {
                var s = e.getAttribute(n + t);
                s || (s = e.getAttribute(t) || "",
                    e.setAttribute(n + t, s))
            };
        e.exports = function (e, t) {
            if (r.isFocusableElement(e, t))
                o(e, a),
                    e.setAttribute(a, "-1");
            else
                for (var s = r.getTabbableElements(e, t), n = s.length; n--;)
                    o(s[n], a),
                        s[n].setAttribute(a, "-1");
            o(e, i.HIDDEN),
                e.setAttribute(i.HIDDEN, "true")
        }
    },
    eea0135b10d234f8ac5a: function (e, t, s) {
        "use strict";
        var i = s("c48bc5d95a63efd7e6a1")
            , r = function () {
                this.focusableSelectors = i.selectors
            }
            , n = r.prototype;
        n.isFocusableElement = function (e, t, s) {
            return !(t && !this._isDisplayed(e)) && (i.nodeName[e.nodeName] ? !e.disabled : !e.contentEditable || (s = s || parseFloat(e.getAttribute("tabindex")),
                !isNaN(s)))
        }
            ,
            n.isTabbableElement = function (e, t) {
                if (t && !this._isDisplayed(e))
                    return !1;
                var s = e.getAttribute("tabindex");
                return s = parseFloat(s),
                    isNaN(s) ? this.isFocusableElement(e, t, s) : s >= 0
            }
            ,
            n._isDisplayed = function (e) {
                var t = e.getBoundingClientRect();
                return (0 !== t.top || 0 !== t.left || 0 !== t.width || 0 !== t.height) && "hidden" !== window.getComputedStyle(e).visibility
            }
            ,
            n.getTabbableElements = function (e, t) {
                for (var s = e.querySelectorAll(this.focusableSelectors), i = s.length, r = [], n = 0; n < i; n++)
                    this.isTabbableElement(s[n], t) && r.push(s[n]);
                return r
            }
            ,
            n.getFocusableElements = function (e, t) {
                for (var s = e.querySelectorAll(this.focusableSelectors), i = s.length, r = [], n = 0; n < i; n++)
                    this.isFocusableElement(s[n], t) && r.push(s[n]);
                return r
            }
            ,
            e.exports = new r
    },
    f05c6ad6d9dff40681ba: function (e, t, s) {
        "use strict";
        var i = s("d7756d5b864d1ed059fc");
        e.exports = function e(t, s) {
            s = s || document.body;
            for (var r = t, n = t; r = r.previousElementSibling;)
                i(r);
            for (; n = n.nextElementSibling;)
                i(n);
            t.parentElement && t.parentElement !== s && e(t.parentElement, s)
        }
    },
    f0a2b002ce28249f7616: function (e, t, s) {
        "use strict";
        var i = s("92ffabb4efcde019ceb6");
        Object.defineProperty(t, "__esModule", {
            value: !0
        }),
            t.specs = void 0;
        var r = i(s("296c308a40840205b1b5"))
            , n = i(s("8e3d392f2055ac645896"))
            , a = i(s("4c5a90989d8112204cc7"))
            , o = s("8509db895c47c71872b9")
            , h = i(s("39fa8cadeaf33260c2c5"));
        const l = {
            ITBGallery: s("1e0f9dba14c11de013b7")
        };
        t.specs = new class {
            constructor() {
                Object.assign(a.default, l),
                    this.bubbleGum = null,
                    this._onAnimReady = this._onAnimReady.bind(this),
                    this._onDomKeyframesCreated = this._onDomKeyframesCreated.bind(this),
                    this._initialize()
            }
            _initialize() {
                o.TextZoom.detect(),
                    this.bubbleGum = new n.default(document.body, {
                        anim: r.default
                    }),
                    this._addEventListeners(),
                    this.bubbleGum.anim.ready.finally(this._onAnimReady)
            }
            _addEventListeners() {
                this.bubbleGum.anim.on(r.default.model.EVENTS.ON_DOM_KEYFRAMES_CREATED, this._onDomKeyframesCreated)
            }
            _onAnimReady() {
                document.fonts.ready.finally((() => {
                    this.bubbleGum.anim.forceUpdate()
                }
                ))
            }
            _onDomKeyframesCreated() {
                new h.default
            }
        }
    },
    f39ade6e1db4b0b57999: function (e, t, s) {
        "use strict";
        e.exports = class {
            constructor() {
                this.local = 0,
                    this.localUnclamped = 0,
                    this.lastPosition = 0
            }
        }
    },
    f55b5fc73ae9bb63f1ac: function (e, t, s) {
        "use strict";
        e.exports = {
            itemsCreated(e) {
                this.model.options.gum || this._isVue || (this.anim.on("ON_RESIZE_IMMEDIATE", this.onResizeImmediate),
                    this.anim.on("ON_RESIZE_DEBOUNCED", this.onResizeDebounced),
                    this.anim.on("ON_BREAKPOINT_CHANGE", this.onBreakpointChange),
                    requestAnimationFrame(this.mounted))
            },
            destroy() {
                this.model.options.gum || this._isVue || (this.anim.off("ON_RESIZE_IMMEDIATE", this.onResizeImmediate),
                    this.anim.off("ON_RESIZE_DEBOUNCED", this.onResizeDebounced),
                    this.anim.off("ON_BREAKPOINT_CHANGE", this.onBreakpointChange))
            }
        }
    },
    f6acc8304ab5c08b3748: function (e, t, s) {
        "use strict";
        e.exports = {
            createItems(e) {
                if (this._items.length)
                    this.itemsCreated(e);
                else {
                    if (!this.model.Item.ConstructorFunction)
                        throw new ReferenceError("MixinGallery::AutoCreateItems - this.model.Item.ConstructorFunction is null");
                    if (0 === this._items.length) {
                        this._items = [],
                            Array.from(this.el.querySelectorAll(this.model.Item.Selector)).forEach(((e, t) => {
                                const s = new this.model.Item.ConstructorFunction({
                                    el: e,
                                    index: t
                                });
                                this._items.push(s)
                            }
                            ));
                        let e = this._items[this._items.length - 1];
                        for (let t = 0; t < this._items.length; t++) {
                            const s = this._items[t];
                            s.prev = e,
                                s.next = this._items[t + 1],
                                e = s
                        }
                        e.next = this._items[0]
                    }
                    this.itemsCreated(e)
                }
            }
        }
    },
    f7b6fa2a6859a7397d22: function (e, t, s) {
        "use strict";
        var i = s("c49cdc2e741b4b837384").SharedInstance
            , r = s("c33087e37c32de2ef66c").majorVersionNumber
            , n = s("1f08afa9d9165d8bee69");
        e.exports = i.share("@marcom/ac-raf-emitter/sharedRAFExecutorInstance", r, n)
    }
});
