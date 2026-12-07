// TransitionsPlus+: pestaña "Iframe JS" del Code Playground.
// ARCHIVO GENERADO por scripts/build-playground.mjs a partir de src/: no lo edites a mano.
// Junta vendor/fix-webm-duration.js, i18n.js, transitions.js, engine.js e index.js sin
// import/export entre archivos. El panel arranca cuando addOnUISdk está listo.
import addOnUISdk from "https://new.express.adobe.com/static/add-on-sdk/sdk.js";
const loadSdk = async () => addOnUISdk;

// ===================== vendor/fix-webm-duration.js =====================
/*! fix-webm-duration 1.0.6 (MIT) - Copyright (c) 2018 Yury Sitnikov. Convertido a módulo ES.
The MIT license

Copyright (c) 2018 Yury Sitnikov

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
const fixWebmDuration = (function () {
    /*
     * This is the list of possible WEBM file sections by their IDs.
     * Possible types: Container, Binary, Uint, Int, String, Float, Date
     */
    var sections = {
        0xa45dfa3: { name: 'EBML', type: 'Container' },
        0x286: { name: 'EBMLVersion', type: 'Uint' },
        0x2f7: { name: 'EBMLReadVersion', type: 'Uint' },
        0x2f2: { name: 'EBMLMaxIDLength', type: 'Uint' },
        0x2f3: { name: 'EBMLMaxSizeLength', type: 'Uint' },
        0x282: { name: 'DocType', type: 'String' },
        0x287: { name: 'DocTypeVersion', type: 'Uint' },
        0x285: { name: 'DocTypeReadVersion', type: 'Uint' },
        0x6c: { name: 'Void', type: 'Binary' },
        0x3f: { name: 'CRC-32', type: 'Binary' },
        0xb538667: { name: 'SignatureSlot', type: 'Container' },
        0x3e8a: { name: 'SignatureAlgo', type: 'Uint' },
        0x3e9a: { name: 'SignatureHash', type: 'Uint' },
        0x3ea5: { name: 'SignaturePublicKey', type: 'Binary' },
        0x3eb5: { name: 'Signature', type: 'Binary' },
        0x3e5b: { name: 'SignatureElements', type: 'Container' },
        0x3e7b: { name: 'SignatureElementList', type: 'Container' },
        0x2532: { name: 'SignedElement', type: 'Binary' },
        0x8538067: { name: 'Segment', type: 'Container' },
        0x14d9b74: { name: 'SeekHead', type: 'Container' },
        0xdbb: { name: 'Seek', type: 'Container' },
        0x13ab: { name: 'SeekID', type: 'Binary' },
        0x13ac: { name: 'SeekPosition', type: 'Uint' },
        0x549a966: { name: 'Info', type: 'Container' },
        0x33a4: { name: 'SegmentUID', type: 'Binary' },
        0x3384: { name: 'SegmentFilename', type: 'String' },
        0x1cb923: { name: 'PrevUID', type: 'Binary' },
        0x1c83ab: { name: 'PrevFilename', type: 'String' },
        0x1eb923: { name: 'NextUID', type: 'Binary' },
        0x1e83bb: { name: 'NextFilename', type: 'String' },
        0x444: { name: 'SegmentFamily', type: 'Binary' },
        0x2924: { name: 'ChapterTranslate', type: 'Container' },
        0x29fc: { name: 'ChapterTranslateEditionUID', type: 'Uint' },
        0x29bf: { name: 'ChapterTranslateCodec', type: 'Uint' },
        0x29a5: { name: 'ChapterTranslateID', type: 'Binary' },
        0xad7b1: { name: 'TimecodeScale', type: 'Uint' },
        0x489: { name: 'Duration', type: 'Float' },
        0x461: { name: 'DateUTC', type: 'Date' },
        0x3ba9: { name: 'Title', type: 'String' },
        0xd80: { name: 'MuxingApp', type: 'String' },
        0x1741: { name: 'WritingApp', type: 'String' },
        // 0xf43b675: { name: 'Cluster', type: 'Container' },
        0x67: { name: 'Timecode', type: 'Uint' },
        0x1854: { name: 'SilentTracks', type: 'Container' },
        0x18d7: { name: 'SilentTrackNumber', type: 'Uint' },
        0x27: { name: 'Position', type: 'Uint' },
        0x2b: { name: 'PrevSize', type: 'Uint' },
        0x23: { name: 'SimpleBlock', type: 'Binary' },
        0x20: { name: 'BlockGroup', type: 'Container' },
        0x21: { name: 'Block', type: 'Binary' },
        0x22: { name: 'BlockVirtual', type: 'Binary' },
        0x35a1: { name: 'BlockAdditions', type: 'Container' },
        0x26: { name: 'BlockMore', type: 'Container' },
        0x6e: { name: 'BlockAddID', type: 'Uint' },
        0x25: { name: 'BlockAdditional', type: 'Binary' },
        0x1b: { name: 'BlockDuration', type: 'Uint' },
        0x7a: { name: 'ReferencePriority', type: 'Uint' },
        0x7b: { name: 'ReferenceBlock', type: 'Int' },
        0x7d: { name: 'ReferenceVirtual', type: 'Int' },
        0x24: { name: 'CodecState', type: 'Binary' },
        0x35a2: { name: 'DiscardPadding', type: 'Int' },
        0xe: { name: 'Slices', type: 'Container' },
        0x68: { name: 'TimeSlice', type: 'Container' },
        0x4c: { name: 'LaceNumber', type: 'Uint' },
        0x4d: { name: 'FrameNumber', type: 'Uint' },
        0x4b: { name: 'BlockAdditionID', type: 'Uint' },
        0x4e: { name: 'Delay', type: 'Uint' },
        0x4f: { name: 'SliceDuration', type: 'Uint' },
        0x48: { name: 'ReferenceFrame', type: 'Container' },
        0x49: { name: 'ReferenceOffset', type: 'Uint' },
        0x4a: { name: 'ReferenceTimeCode', type: 'Uint' },
        0x2f: { name: 'EncryptedBlock', type: 'Binary' },
        0x654ae6b: { name: 'Tracks', type: 'Container' },
        0x2e: { name: 'TrackEntry', type: 'Container' },
        0x57: { name: 'TrackNumber', type: 'Uint' },
        0x33c5: { name: 'TrackUID', type: 'Uint' },
        0x3: { name: 'TrackType', type: 'Uint' },
        0x39: { name: 'FlagEnabled', type: 'Uint' },
        0x8: { name: 'FlagDefault', type: 'Uint' },
        0x15aa: { name: 'FlagForced', type: 'Uint' },
        0x1c: { name: 'FlagLacing', type: 'Uint' },
        0x2de7: { name: 'MinCache', type: 'Uint' },
        0x2df8: { name: 'MaxCache', type: 'Uint' },
        0x3e383: { name: 'DefaultDuration', type: 'Uint' },
        0x34e7a: { name: 'DefaultDecodedFieldDuration', type: 'Uint' },
        0x3314f: { name: 'TrackTimecodeScale', type: 'Float' },
        0x137f: { name: 'TrackOffset', type: 'Int' },
        0x15ee: { name: 'MaxBlockAdditionID', type: 'Uint' },
        0x136e: { name: 'Name', type: 'String' },
        0x2b59c: { name: 'Language', type: 'String' },
        0x6: { name: 'CodecID', type: 'String' },
        0x23a2: { name: 'CodecPrivate', type: 'Binary' },
        0x58688: { name: 'CodecName', type: 'String' },
        0x3446: { name: 'AttachmentLink', type: 'Uint' },
        0x1a9697: { name: 'CodecSettings', type: 'String' },
        0x1b4040: { name: 'CodecInfoURL', type: 'String' },
        0x6b240: { name: 'CodecDownloadURL', type: 'String' },
        0x2a: { name: 'CodecDecodeAll', type: 'Uint' },
        0x2fab: { name: 'TrackOverlay', type: 'Uint' },
        0x16aa: { name: 'CodecDelay', type: 'Uint' },
        0x16bb: { name: 'SeekPreRoll', type: 'Uint' },
        0x2624: { name: 'TrackTranslate', type: 'Container' },
        0x26fc: { name: 'TrackTranslateEditionUID', type: 'Uint' },
        0x26bf: { name: 'TrackTranslateCodec', type: 'Uint' },
        0x26a5: { name: 'TrackTranslateTrackID', type: 'Binary' },
        0x60: { name: 'Video', type: 'Container' },
        0x1a: { name: 'FlagInterlaced', type: 'Uint' },
        0x13b8: { name: 'StereoMode', type: 'Uint' },
        0x13c0: { name: 'AlphaMode', type: 'Uint' },
        0x13b9: { name: 'OldStereoMode', type: 'Uint' },
        0x30: { name: 'PixelWidth', type: 'Uint' },
        0x3a: { name: 'PixelHeight', type: 'Uint' },
        0x14aa: { name: 'PixelCropBottom', type: 'Uint' },
        0x14bb: { name: 'PixelCropTop', type: 'Uint' },
        0x14cc: { name: 'PixelCropLeft', type: 'Uint' },
        0x14dd: { name: 'PixelCropRight', type: 'Uint' },
        0x14b0: { name: 'DisplayWidth', type: 'Uint' },
        0x14ba: { name: 'DisplayHeight', type: 'Uint' },
        0x14b2: { name: 'DisplayUnit', type: 'Uint' },
        0x14b3: { name: 'AspectRatioType', type: 'Uint' },
        0xeb524: { name: 'ColourSpace', type: 'Binary' },
        0xfb523: { name: 'GammaValue', type: 'Float' },
        0x383e3: { name: 'FrameRate', type: 'Float' },
        0x61: { name: 'Audio', type: 'Container' },
        0x35: { name: 'SamplingFrequency', type: 'Float' },
        0x38b5: { name: 'OutputSamplingFrequency', type: 'Float' },
        0x1f: { name: 'Channels', type: 'Uint' },
        0x3d7b: { name: 'ChannelPositions', type: 'Binary' },
        0x2264: { name: 'BitDepth', type: 'Uint' },
        0x62: { name: 'TrackOperation', type: 'Container' },
        0x63: { name: 'TrackCombinePlanes', type: 'Container' },
        0x64: { name: 'TrackPlane', type: 'Container' },
        0x65: { name: 'TrackPlaneUID', type: 'Uint' },
        0x66: { name: 'TrackPlaneType', type: 'Uint' },
        0x69: { name: 'TrackJoinBlocks', type: 'Container' },
        0x6d: { name: 'TrackJoinUID', type: 'Uint' },
        0x40: { name: 'TrickTrackUID', type: 'Uint' },
        0x41: { name: 'TrickTrackSegmentUID', type: 'Binary' },
        0x46: { name: 'TrickTrackFlag', type: 'Uint' },
        0x47: { name: 'TrickMasterTrackUID', type: 'Uint' },
        0x44: { name: 'TrickMasterTrackSegmentUID', type: 'Binary' },
        0x2d80: { name: 'ContentEncodings', type: 'Container' },
        0x2240: { name: 'ContentEncoding', type: 'Container' },
        0x1031: { name: 'ContentEncodingOrder', type: 'Uint' },
        0x1032: { name: 'ContentEncodingScope', type: 'Uint' },
        0x1033: { name: 'ContentEncodingType', type: 'Uint' },
        0x1034: { name: 'ContentCompression', type: 'Container' },
        0x254: { name: 'ContentCompAlgo', type: 'Uint' },
        0x255: { name: 'ContentCompSettings', type: 'Binary' },
        0x1035: { name: 'ContentEncryption', type: 'Container' },
        0x7e1: { name: 'ContentEncAlgo', type: 'Uint' },
        0x7e2: { name: 'ContentEncKeyID', type: 'Binary' },
        0x7e3: { name: 'ContentSignature', type: 'Binary' },
        0x7e4: { name: 'ContentSigKeyID', type: 'Binary' },
        0x7e5: { name: 'ContentSigAlgo', type: 'Uint' },
        0x7e6: { name: 'ContentSigHashAlgo', type: 'Uint' },
        0xc53bb6b: { name: 'Cues', type: 'Container' },
        0x3b: { name: 'CuePoint', type: 'Container' },
        0x33: { name: 'CueTime', type: 'Uint' },
        0x37: { name: 'CueTrackPositions', type: 'Container' },
        0x77: { name: 'CueTrack', type: 'Uint' },
        0x71: { name: 'CueClusterPosition', type: 'Uint' },
        0x70: { name: 'CueRelativePosition', type: 'Uint' },
        0x32: { name: 'CueDuration', type: 'Uint' },
        0x1378: { name: 'CueBlockNumber', type: 'Uint' },
        0x6a: { name: 'CueCodecState', type: 'Uint' },
        0x5b: { name: 'CueReference', type: 'Container' },
        0x16: { name: 'CueRefTime', type: 'Uint' },
        0x17: { name: 'CueRefCluster', type: 'Uint' },
        0x135f: { name: 'CueRefNumber', type: 'Uint' },
        0x6b: { name: 'CueRefCodecState', type: 'Uint' },
        0x941a469: { name: 'Attachments', type: 'Container' },
        0x21a7: { name: 'AttachedFile', type: 'Container' },
        0x67e: { name: 'FileDescription', type: 'String' },
        0x66e: { name: 'FileName', type: 'String' },
        0x660: { name: 'FileMimeType', type: 'String' },
        0x65c: { name: 'FileData', type: 'Binary' },
        0x6ae: { name: 'FileUID', type: 'Uint' },
        0x675: { name: 'FileReferral', type: 'Binary' },
        0x661: { name: 'FileUsedStartTime', type: 'Uint' },
        0x662: { name: 'FileUsedEndTime', type: 'Uint' },
        0x43a770: { name: 'Chapters', type: 'Container' },
        0x5b9: { name: 'EditionEntry', type: 'Container' },
        0x5bc: { name: 'EditionUID', type: 'Uint' },
        0x5bd: { name: 'EditionFlagHidden', type: 'Uint' },
        0x5db: { name: 'EditionFlagDefault', type: 'Uint' },
        0x5dd: { name: 'EditionFlagOrdered', type: 'Uint' },
        0x36: { name: 'ChapterAtom', type: 'Container' },
        0x33c4: { name: 'ChapterUID', type: 'Uint' },
        0x1654: { name: 'ChapterStringUID', type: 'String' },
        0x11: { name: 'ChapterTimeStart', type: 'Uint' },
        0x12: { name: 'ChapterTimeEnd', type: 'Uint' },
        0x18: { name: 'ChapterFlagHidden', type: 'Uint' },
        0x598: { name: 'ChapterFlagEnabled', type: 'Uint' },
        0x2e67: { name: 'ChapterSegmentUID', type: 'Binary' },
        0x2ebc: { name: 'ChapterSegmentEditionUID', type: 'Uint' },
        0x23c3: { name: 'ChapterPhysicalEquiv', type: 'Uint' },
        0xf: { name: 'ChapterTrack', type: 'Container' },
        0x9: { name: 'ChapterTrackNumber', type: 'Uint' },
        0x0: { name: 'ChapterDisplay', type: 'Container' },
        0x5: { name: 'ChapString', type: 'String' },
        0x37c: { name: 'ChapLanguage', type: 'String' },
        0x37e: { name: 'ChapCountry', type: 'String' },
        0x2944: { name: 'ChapProcess', type: 'Container' },
        0x2955: { name: 'ChapProcessCodecID', type: 'Uint' },
        0x50d: { name: 'ChapProcessPrivate', type: 'Binary' },
        0x2911: { name: 'ChapProcessCommand', type: 'Container' },
        0x2922: { name: 'ChapProcessTime', type: 'Uint' },
        0x2933: { name: 'ChapProcessData', type: 'Binary' },
        0x254c367: { name: 'Tags', type: 'Container' },
        0x3373: { name: 'Tag', type: 'Container' },
        0x23c0: { name: 'Targets', type: 'Container' },
        0x28ca: { name: 'TargetTypeValue', type: 'Uint' },
        0x23ca: { name: 'TargetType', type: 'String' },
        0x23c5: { name: 'TagTrackUID', type: 'Uint' },
        0x23c9: { name: 'TagEditionUID', type: 'Uint' },
        0x23c4: { name: 'TagChapterUID', type: 'Uint' },
        0x23c6: { name: 'TagAttachmentUID', type: 'Uint' },
        0x27c8: { name: 'SimpleTag', type: 'Container' },
        0x5a3: { name: 'TagName', type: 'String' },
        0x47a: { name: 'TagLanguage', type: 'String' },
        0x484: { name: 'TagDefault', type: 'Uint' },
        0x487: { name: 'TagString', type: 'String' },
        0x485: { name: 'TagBinary', type: 'Binary' }
    };

    function doInherit(newClass, baseClass) {
        newClass.prototype = Object.create(baseClass.prototype);
        newClass.prototype.constructor = newClass;
    }

    function WebmBase(name, type) {
        this.name = name || 'Unknown';
        this.type = type || 'Unknown';
    }
    WebmBase.prototype.updateBySource = function() { };
    WebmBase.prototype.setSource = function(source) {
        this.source = source;
        this.updateBySource();
    };
    WebmBase.prototype.updateByData = function() { };
    WebmBase.prototype.setData = function(data) {
        this.data = data;
        this.updateByData();
    };

    function WebmUint(name, type) {
        WebmBase.call(this, name, type || 'Uint');
    }
    doInherit(WebmUint, WebmBase);
    function padHex(hex) {
        return hex.length % 2 === 1 ? '0' + hex : hex;
    }
    WebmUint.prototype.updateBySource = function() {
        // use hex representation of a number instead of number value
        this.data = '';
        for (var i = 0; i < this.source.length; i++) {
            var hex = this.source[i].toString(16);
            this.data += padHex(hex);
        }
    };
    WebmUint.prototype.updateByData = function() {
        var length = this.data.length / 2;
        this.source = new Uint8Array(length);
        for (var i = 0; i < length; i++) {
            var hex = this.data.substr(i * 2, 2);
            this.source[i] = parseInt(hex, 16);
        }
    };
    WebmUint.prototype.getValue = function() {
        return parseInt(this.data, 16);
    };
    WebmUint.prototype.setValue = function(value) {
        this.setData(padHex(value.toString(16)));
    };

    function WebmFloat(name, type) {
        WebmBase.call(this, name, type || 'Float');
    }
    doInherit(WebmFloat, WebmBase);
    WebmFloat.prototype.getFloatArrayType = function() {
        return this.source && this.source.length === 4 ? Float32Array : Float64Array;
    };
    WebmFloat.prototype.updateBySource = function() {
        var byteArray = this.source.reverse();
        var floatArrayType = this.getFloatArrayType();
        var floatArray = new floatArrayType(byteArray.buffer);
        this.data = floatArray[0];
    };
    WebmFloat.prototype.updateByData = function() {
        var floatArrayType = this.getFloatArrayType();
        var floatArray = new floatArrayType([ this.data ]);
        var byteArray = new Uint8Array(floatArray.buffer);
        this.source = byteArray.reverse();
    };
    WebmFloat.prototype.getValue = function() {
        return this.data;
    };
    WebmFloat.prototype.setValue = function(value) {
        this.setData(value);
    };

    function WebmContainer(name, type) {
        WebmBase.call(this, name, type || 'Container');
    }
    doInherit(WebmContainer, WebmBase);
    WebmContainer.prototype.readByte = function() {
        return this.source[this.offset++];
    };
    WebmContainer.prototype.readUint = function() {
        var firstByte = this.readByte();
        var bytes = 8 - firstByte.toString(2).length;
        var value = firstByte - (1 << (7 - bytes));
        for (var i = 0; i < bytes; i++) {
            // don't use bit operators to support x86
            value *= 256;
            value += this.readByte();
        }
        return value;
    };
    WebmContainer.prototype.updateBySource = function() {
        this.data = [];
        for (this.offset = 0; this.offset < this.source.length; this.offset = end) {
            var id = this.readUint();
            var len = this.readUint();
            var end = Math.min(this.offset + len, this.source.length);
            var data = this.source.slice(this.offset, end);

            var info = sections[id] || { name: 'Unknown', type: 'Unknown' };
            var ctr = WebmBase;
            switch (info.type) {
                case 'Container':
                    ctr = WebmContainer;
                    break;
                case 'Uint':
                    ctr = WebmUint;
                    break;
                case 'Float':
                    ctr = WebmFloat;
                    break;
            }
            var section = new ctr(info.name, info.type);
            section.setSource(data);
            this.data.push({
                id: id,
                idHex: id.toString(16),
                data: section
            });
        }
    };
    WebmContainer.prototype.writeUint = function(x, draft) {
        for (var bytes = 1, flag = 0x80; x >= flag && bytes < 8; bytes++, flag *= 0x80) { }

        if (!draft) {
            var value = flag + x;
            for (var i = bytes - 1; i >= 0; i--) {
                // don't use bit operators to support x86
                var c = value % 256;
                this.source[this.offset + i] = c;
                value = (value - c) / 256;
            }
        }

        this.offset += bytes;
    };
    WebmContainer.prototype.writeSections = function(draft) {
        this.offset = 0;
        for (var i = 0; i < this.data.length; i++) {
            var section = this.data[i],
                content = section.data.source,
                contentLength = content.length;
            this.writeUint(section.id, draft);
            this.writeUint(contentLength, draft);
            if (!draft) {
                this.source.set(content, this.offset);
            }
            this.offset += contentLength;
        }
        return this.offset;
    };
    WebmContainer.prototype.updateByData = function() {
        // run without accessing this.source to determine total length - need to know it to create Uint8Array
        var length = this.writeSections('draft');
        this.source = new Uint8Array(length);
        // now really write data
        this.writeSections();
    };
    WebmContainer.prototype.getSectionById = function(id) {
        for (var i = 0; i < this.data.length; i++) {
            var section = this.data[i];
            if (section.id === id) {
                return section.data;
            }
        }
        return null;
    };

    function WebmFile(source) {
        WebmContainer.call(this, 'File', 'File');
        this.setSource(source);
    }
    doInherit(WebmFile, WebmContainer);
    WebmFile.prototype.fixDuration = function(duration, options) {
        var logger = options && options.logger;
        if (logger === undefined) {
            logger = function(message) {
                console.log(message);
            };
        } else if (!logger) {
            logger = function() { };
        }

        var segmentSection = this.getSectionById(0x8538067);
        if (!segmentSection) {
            logger('[fix-webm-duration] Segment section is missing');
            return false;
        }

        var infoSection = segmentSection.getSectionById(0x549a966);
        if (!infoSection) {
            logger('[fix-webm-duration] Info section is missing');
            return false;
        }

        var timeScaleSection = infoSection.getSectionById(0xad7b1);
        if (!timeScaleSection) {
            logger('[fix-webm-duration] TimecodeScale section is missing');
            return false;
        }

        var durationSection = infoSection.getSectionById(0x489);
        if (durationSection) {
            if (durationSection.getValue() <= 0) {
                logger(`[fix-webm-duration] Duration section is present, but the value is ${durationSection.getValue()}`);
                durationSection.setValue(duration);
            } else {
                logger(`[fix-webm-duration] Duration section is present, and the value is ${durationSection.getValue()}`);
                return false;
            }
        } else {
            logger('[fix-webm-duration] Duration section is missing');
            // append Duration section
            durationSection = new WebmFloat('Duration', 'Float');
            durationSection.setValue(duration);
            infoSection.data.push({
                id: 0x489,
                data: durationSection
            });
        }

        // set default time scale to 1 millisecond (1000000 nanoseconds)
        timeScaleSection.setValue(1000000);
        infoSection.updateByData();
        segmentSection.updateByData();
        this.updateByData();

        return true;
    };
    WebmFile.prototype.toBlob = function(mimeType) {
        return new Blob([ this.source.buffer ], { type: mimeType || 'video/webm' });
    };

    function fixWebmDuration(blob, duration, callback, options) {
        // The callback may be omitted - then the third argument is options
        if (typeof callback === "object") {
            options = callback;
            callback = undefined;
        }

        if (!callback) {
            return new Promise(function(resolve) {
                fixWebmDuration(blob, duration, resolve, options);
            });
        }

        try {
            var reader = new FileReader();
            reader.onloadend = function() {
                try {
                    var file = new WebmFile(new Uint8Array(reader.result));
                    if (file.fixDuration(duration, options)) {
                        blob = file.toBlob(blob.type);
                    }
                } catch (ex) {
                    // ignore
                }
                callback(blob);
            };
            reader.readAsArrayBuffer(blob);
        } catch (ex) {
            callback(blob);
        }
    }

    // Support AMD import default
    fixWebmDuration.default = fixWebmDuration;

    return fixWebmDuration;
})();

// ===================== i18n.js =====================
// Textos de la interfaz en varios idiomas.
// El idioma se toma de Adobe Express (addOnUISdk.app.ui.locale, p. ej. "es-ES") y cambia
// en vivo con el evento "localechange". Si el idioma no está traducido se usa inglés.
// Para agregar un idioma: copia el bloque "en", cambia la clave (p. ej. "de") y traduce.

const MESSAGES = {
    en: {
        "meta.description": "Join two clips with a professional transition and add them to Adobe Express",
        tagline: "Join two clips with a transition and add them to your project.",
        "h.clips": "1. Clips",
        "h.transition": "2. Transition",
        "h.settings": "3. Settings",
        "clip.a": "Outgoing clip",
        "clip.b": "Incoming clip",
        "clip.loading": "Loading…",
        "clip.info": "{name} · {secs} s",
        "aria.transition": "Transition",
        "aria.preview": "Preview",
        duration: "Duration",
        result: "Output",
        "mode.full": "Full video (A + transition + B)",
        "mode.segment": "Transition section only",
        handle: "Margin",
        audio: "Crossfade the audio too",
        "btn.preview": "Preview",
        "btn.insert": "Create and insert",
        "btn.create": "Create video",
        "btn.cancel": "Cancel",
        "btn.download": "Download the video",
        note: "The video is processed in your browser in real time: it takes as long as the result lasts. Keep the panel open meanwhile.",
        "st.pick": "Choose both clips to start.",
        "st.ready": "Ready. Watch the preview or create the video.",
        "st.readyTest": "Ready (test mode outside Express: the video will be downloaded).",
        "st.creating": "Creating the video… (real time)",
        "st.previewing": "Playing preview…",
        "st.cancelled": "Cancelled.",
        "st.previewDone": "Preview finished.",
        "st.failed": "Something went wrong: {msg}",
        "st.created": "Video created ({mb} MB).",
        "st.inserting": "Inserting into your project…",
        "st.inserted": "Done! The video was added to your project.",
        "st.rejected": "Express did not accept the video ({msg}). You can download it and upload it manually.",
        "err.load": "Couldn't read \"{name}\". Try MP4 (H.264), WebM, JPG or PNG.",
        "clips.hint": "Each clip can be a video or an image (JPG, PNG, WebP).",
        "clip.image": "{name} · image · {secs} s",
        "still": "Image",
        "h.output": "4. Output video",
        "size": "Size",
        "size.auto": "Same as clip A",
        "size.1920x1080": "16:9 · 1920×1080",
        "size.1280x720": "16:9 · 1280×720 (lighter)",
        "size.1080x1920": "9:16 · 1080×1920",
        "size.1080x1350": "4:5 · 1080×1350",
        "size.1080x1080": "1:1 · 1080×1080",
        "fit": "Fit",
        "fit.cover": "Fill (crops edges)",
        "fit.blur": "Blurred background",
        "fit.contain": "Black bars",
        "estimate": "Result: {w}×{h} px · {secs} s · up to about {mb} MB",
        "tr.crossfade": "Crossfade",
        "tr.dip-black": "Dip to black",
        "tr.flash": "White flash",
        "tr.wipe": "Soft wipe",
        "tr.push": "Push",
        "tr.slide-up": "Slide up",
        "tr.zoom": "Zoom",
        "tr.iris": "Circle",
        "tr.blur": "Blur",
        "tr.spin": "Quick spin",
        "tr.blinds": "Blinds",
        "tr.glitch": "Glitch",
    },
    es: {
        "meta.description": "Une dos clips con transiciones profesionales e insértalos en Adobe Express",
        tagline: "Une dos clips con una transición y agrégalos a tu proyecto.",
        "h.clips": "1. Clips",
        "h.transition": "2. Transición",
        "h.settings": "3. Ajustes",
        "clip.a": "Clip saliente",
        "clip.b": "Clip entrante",
        "clip.loading": "Cargando…",
        "clip.info": "{name} · {secs} s",
        "aria.transition": "Transición",
        "aria.preview": "Vista previa",
        duration: "Duración",
        result: "Resultado",
        "mode.full": "Video completo (A + transición + B)",
        "mode.segment": "Solo el tramo de la transición",
        handle: "Margen",
        audio: "Cruzar también el audio",
        "btn.preview": "Vista previa",
        "btn.insert": "Crear e insertar",
        "btn.create": "Crear video",
        "btn.cancel": "Cancelar",
        "btn.download": "Descargar el video",
        note: "El video se procesa en tu navegador en tiempo real: tarda lo mismo que dura el resultado. Mantén el panel abierto mientras tanto.",
        "st.pick": "Elige los dos clips para empezar.",
        "st.ready": "Listo. Mira la vista previa o crea el video.",
        "st.readyTest": "Listo (modo prueba fuera de Express: el video se descargará).",
        "st.creating": "Creando el video… (tiempo real)",
        "st.previewing": "Reproduciendo vista previa…",
        "st.cancelled": "Cancelado.",
        "st.previewDone": "Vista previa terminada.",
        "st.failed": "Algo falló: {msg}",
        "st.created": "Video creado ({mb} MB).",
        "st.inserting": "Insertando en tu proyecto…",
        "st.inserted": "¡Listo! El video se agregó a tu proyecto.",
        "st.rejected": "Express no aceptó el video ({msg}). Puedes descargarlo y subirlo a mano.",
        "err.load": "No se pudo leer \"{name}\". Prueba con MP4 (H.264), WebM, JPG o PNG.",
        "clips.hint": "Cada clip puede ser un video o una imagen (JPG, PNG, WebP).",
        "clip.image": "{name} · imagen · {secs} s",
        "still": "Imagen",
        "h.output": "4. Video resultante",
        "size": "Tamaño",
        "size.auto": "Igual que el clip A",
        "size.1920x1080": "16:9 · 1920×1080",
        "size.1280x720": "16:9 · 1280×720 (liviano)",
        "size.1080x1920": "9:16 · 1080×1920",
        "size.1080x1350": "4:5 · 1080×1350",
        "size.1080x1080": "1:1 · 1080×1080",
        "fit": "Encuadre",
        "fit.cover": "Llenar (recorta)",
        "fit.blur": "Fondo desenfocado",
        "fit.contain": "Barras negras",
        "estimate": "Resultado: {w}×{h} px · {secs} s · hasta unos {mb} MB",
        "tr.crossfade": "Fundido cruzado",
        "tr.dip-black": "Fundido a negro",
        "tr.flash": "Destello blanco",
        "tr.wipe": "Barrido suave",
        "tr.push": "Empujar",
        "tr.slide-up": "Deslizar arriba",
        "tr.zoom": "Zoom",
        "tr.iris": "Círculo",
        "tr.blur": "Desenfoque",
        "tr.spin": "Giro rápido",
        "tr.blinds": "Persianas",
        "tr.glitch": "Glitch",
    },
    pt: {
        "meta.description": "Una dois clipes com transições profissionais e insira-os no Adobe Express",
        tagline: "Una dois clipes com uma transição e adicione-os ao seu projeto.",
        "h.clips": "1. Clipes",
        "h.transition": "2. Transição",
        "h.settings": "3. Ajustes",
        "clip.a": "Clipe de saída",
        "clip.b": "Clipe de entrada",
        "clip.loading": "Carregando…",
        "clip.info": "{name} · {secs} s",
        "aria.transition": "Transição",
        "aria.preview": "Pré-visualização",
        duration: "Duração",
        result: "Resultado",
        "mode.full": "Vídeo completo (A + transição + B)",
        "mode.segment": "Só o trecho da transição",
        handle: "Margem",
        audio: "Cruzar também o áudio",
        "btn.preview": "Pré-visualizar",
        "btn.insert": "Criar e inserir",
        "btn.create": "Criar vídeo",
        "btn.cancel": "Cancelar",
        "btn.download": "Baixar o vídeo",
        note: "O vídeo é processado no seu navegador em tempo real: leva o mesmo tempo que a duração do resultado. Mantenha o painel aberto enquanto isso.",
        "st.pick": "Escolha os dois clipes para começar.",
        "st.ready": "Pronto. Veja a pré-visualização ou crie o vídeo.",
        "st.readyTest": "Pronto (modo de teste fora do Express: o vídeo será baixado).",
        "st.creating": "Criando o vídeo… (tempo real)",
        "st.previewing": "Reproduzindo a pré-visualização…",
        "st.cancelled": "Cancelado.",
        "st.previewDone": "Pré-visualização concluída.",
        "st.failed": "Algo deu errado: {msg}",
        "st.created": "Vídeo criado ({mb} MB).",
        "st.inserting": "Inserindo no seu projeto…",
        "st.inserted": "Pronto! O vídeo foi adicionado ao seu projeto.",
        "st.rejected": "O Express não aceitou o vídeo ({msg}). Você pode baixá-lo e enviá-lo manualmente.",
        "err.load": "Não foi possível ler \"{name}\". Tente MP4 (H.264), WebM, JPG ou PNG.",
        "clips.hint": "Cada clipe pode ser um vídeo ou uma imagem (JPG, PNG, WebP).",
        "clip.image": "{name} · imagem · {secs} s",
        "still": "Imagem",
        "h.output": "4. Vídeo final",
        "size": "Tamanho",
        "size.auto": "Igual ao clipe A",
        "size.1920x1080": "16:9 · 1920×1080",
        "size.1280x720": "16:9 · 1280×720 (leve)",
        "size.1080x1920": "9:16 · 1080×1920",
        "size.1080x1350": "4:5 · 1080×1350",
        "size.1080x1080": "1:1 · 1080×1080",
        "fit": "Enquadramento",
        "fit.cover": "Preencher (corta)",
        "fit.blur": "Fundo desfocado",
        "fit.contain": "Barras pretas",
        "estimate": "Resultado: {w}×{h} px · {secs} s · até cerca de {mb} MB",
        "tr.crossfade": "Fusão cruzada",
        "tr.dip-black": "Fusão para preto",
        "tr.flash": "Flash branco",
        "tr.wipe": "Cortina suave",
        "tr.push": "Empurrar",
        "tr.slide-up": "Deslizar para cima",
        "tr.zoom": "Zoom",
        "tr.iris": "Círculo",
        "tr.blur": "Desfoque",
        "tr.spin": "Giro rápido",
        "tr.blinds": "Persianas",
        "tr.glitch": "Glitch",
    },
    fr: {
        "meta.description": "Reliez deux clips avec des transitions professionnelles et insérez-les dans Adobe Express",
        tagline: "Reliez deux clips avec une transition et ajoutez-les à votre projet.",
        "h.clips": "1. Clips",
        "h.transition": "2. Transition",
        "h.settings": "3. Réglages",
        "clip.a": "Clip sortant",
        "clip.b": "Clip entrant",
        "clip.loading": "Chargement…",
        "clip.info": "{name} · {secs} s",
        "aria.transition": "Transition",
        "aria.preview": "Aperçu",
        duration: "Durée",
        result: "Résultat",
        "mode.full": "Vidéo complète (A + transition + B)",
        "mode.segment": "Seulement la transition",
        handle: "Marge",
        audio: "Fondre aussi l'audio",
        "btn.preview": "Aperçu",
        "btn.insert": "Créer et insérer",
        "btn.create": "Créer la vidéo",
        "btn.cancel": "Annuler",
        "btn.download": "Télécharger la vidéo",
        note: "La vidéo est traitée dans votre navigateur en temps réel : cela prend autant de temps que la durée du résultat. Gardez le panneau ouvert pendant ce temps.",
        "st.pick": "Choisissez les deux clips pour commencer.",
        "st.ready": "Prêt. Regardez l'aperçu ou créez la vidéo.",
        "st.readyTest": "Prêt (mode test hors d'Express : la vidéo sera téléchargée).",
        "st.creating": "Création de la vidéo… (temps réel)",
        "st.previewing": "Lecture de l'aperçu…",
        "st.cancelled": "Annulé.",
        "st.previewDone": "Aperçu terminé.",
        "st.failed": "Une erreur s'est produite : {msg}",
        "st.created": "Vidéo créée ({mb} Mo).",
        "st.inserting": "Insertion dans votre projet…",
        "st.inserted": "C'est fait ! La vidéo a été ajoutée à votre projet.",
        "st.rejected": "Express n'a pas accepté la vidéo ({msg}). Vous pouvez la télécharger et l'importer manuellement.",
        "err.load": "Impossible de lire « {name} ». Essayez MP4 (H.264), WebM, JPG ou PNG.",
        "clips.hint": "Chaque clip peut être une vidéo ou une image (JPG, PNG, WebP).",
        "clip.image": "{name} · image · {secs} s",
        "still": "Image",
        "h.output": "4. Vidéo finale",
        "size": "Taille",
        "size.auto": "Comme le clip A",
        "size.1920x1080": "16:9 · 1920×1080",
        "size.1280x720": "16:9 · 1280×720 (léger)",
        "size.1080x1920": "9:16 · 1080×1920",
        "size.1080x1350": "4:5 · 1080×1350",
        "size.1080x1080": "1:1 · 1080×1080",
        "fit": "Cadrage",
        "fit.cover": "Remplir (rogne)",
        "fit.blur": "Fond flou",
        "fit.contain": "Bandes noires",
        "estimate": "Résultat : {w}×{h} px · {secs} s · jusqu’à environ {mb} Mo",
        "tr.crossfade": "Fondu enchaîné",
        "tr.dip-black": "Fondu au noir",
        "tr.flash": "Flash blanc",
        "tr.wipe": "Volet doux",
        "tr.push": "Pousser",
        "tr.slide-up": "Glisser vers le haut",
        "tr.zoom": "Zoom",
        "tr.iris": "Cercle",
        "tr.blur": "Flou",
        "tr.spin": "Rotation rapide",
        "tr.blinds": "Stores",
        "tr.glitch": "Glitch",
    },
};

const FALLBACK = "en";
let current = FALLBACK;
let currentLocale = "en-US";

// "es-ES" -> "es", "pt-BR" -> "pt", "zh-Hans-CN" -> "zh" (sin traducir => inglés)
function setLocale(locale) {
    currentLocale = typeof locale === "string" && locale ? locale : "en-US";
    const lang = currentLocale.split("-")[0].toLowerCase();
    current = MESSAGES[lang] ? lang : FALLBACK;
    document.documentElement.lang = current;
    return current;
}

function getLang() {
    return current;
}

function t(key, params = {}) {
    const text = MESSAGES[current][key] ?? MESSAGES[FALLBACK][key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, k) => (k in params ? String(params[k]) : `{${k}}`));
}

// Números con el separador decimal del idioma (0,8 en español, 0.8 en inglés)
function num(n, digits = 1) {
    const opts = { minimumFractionDigits: digits, maximumFractionDigits: digits };
    try {
        return new Intl.NumberFormat(currentLocale, opts).format(n);
    } catch {
        return new Intl.NumberFormat(current, opts).format(n);
    }
}

// Traduce todo el HTML marcado con data-i18n (texto) y data-i18n-aria (aria-label)
function translatePage(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    root.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    const meta = root.querySelector('meta[name="description"]');
    if (meta) meta.content = t("meta.description");
}

// ===================== transitions.js =====================
// Biblioteca de transiciones.
// Cada transición dibuja en `ctx` la mezcla de dos fuentes ya ajustadas al lienzo
// (a = clip saliente, b = clip entrante) para un progreso p en [0, 1].

const ease = {
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    out: (t) => 1 - Math.pow(1 - t, 3),
    in: (t) => t * t * t,
};

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

// Ruido determinista por cuadro para el glitch (misma semilla => mismo resultado)
function rand(seed) {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
}

function full(ctx, src, w, h, alpha = 1) {
    ctx.globalAlpha = alpha;
    ctx.drawImage(src, 0, 0, w, h);
    ctx.globalAlpha = 1;
}

// `name` es solo de referencia: el panel muestra el nombre traducido de i18n.js (clave "tr.<id>").
const TRANSITIONS = [
    {
        id: "crossfade",
        name: "Crossfade",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            full(ctx, a, w, h);
            full(ctx, b, w, h, t);
        },
    },
    {
        id: "dip-black",
        name: "Dip to black",
        draw(ctx, a, b, p, w, h) {
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, w, h);
            if (p < 0.5) full(ctx, a, w, h, 1 - ease.inOut(p * 2));
            else full(ctx, b, w, h, ease.inOut((p - 0.5) * 2));
        },
    },
    {
        id: "flash",
        name: "White flash",
        draw(ctx, a, b, p, w, h) {
            full(ctx, p < 0.5 ? a : b, w, h);
            const k = 1 - Math.abs(p - 0.5) * 2; // 0 -> 1 -> 0
            ctx.fillStyle = `rgba(255,255,255,${ease.out(k)})`;
            ctx.fillRect(0, 0, w, h);
        },
    },
    {
        id: "wipe",
        name: "Soft wipe",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            const soft = w * 0.15;
            const x = -soft + t * (w + soft * 2);
            full(ctx, a, w, h);
            // máscara con borde suave: dibujamos B a través de un degradado
            ctx.save();
            const g = ctx.createLinearGradient(x - soft, 0, x + soft, 0);
            g.addColorStop(0, "rgba(0,0,0,1)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            const m = scratch(w, h, "wipe");
            const mc = m.getContext("2d");
            mc.globalCompositeOperation = "source-over";
            mc.clearRect(0, 0, w, h);
            mc.drawImage(b, 0, 0, w, h);
            mc.globalCompositeOperation = "destination-in";
            mc.fillStyle = g;
            mc.fillRect(0, 0, w, h);
            ctx.drawImage(m, 0, 0);
            ctx.restore();
        },
    },
    {
        id: "push",
        name: "Push",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            ctx.drawImage(a, -t * w, 0, w, h);
            ctx.drawImage(b, w - t * w, 0, w, h);
        },
    },
    {
        id: "slide-up",
        name: "Slide up",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            full(ctx, a, w, h);
            ctx.fillStyle = "rgba(0,0,0,0.35)";
            ctx.fillRect(0, 0, w, h * (1 - t) + 0.01);
            ctx.drawImage(b, 0, h - t * h, w, h);
        },
    },
    {
        id: "zoom",
        name: "Zoom",
        draw(ctx, a, b, p, w, h) {
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, w, h);
            const t = ease.inOut(p);
            const sa = 1 + t * 1.5; // A se acerca y desaparece
            const sbz = 1 + (1 - t) * 0.8; // B llega desde cerca y se asienta
            ctx.save();
            ctx.globalAlpha = 1 - t;
            ctx.translate(w / 2, h / 2);
            ctx.scale(sa, sa);
            ctx.drawImage(a, -w / 2, -h / 2, w, h);
            ctx.restore();
            ctx.save();
            ctx.globalAlpha = clamp(t * 1.4);
            ctx.translate(w / 2, h / 2);
            ctx.scale(sbz, sbz);
            ctx.drawImage(b, -w / 2, -h / 2, w, h);
            ctx.restore();
        },
    },
    {
        id: "iris",
        name: "Circle",
        draw(ctx, a, b, p, w, h) {
            const t = ease.inOut(p);
            full(ctx, a, w, h);
            const r = Math.hypot(w, h) / 2 * t;
            ctx.save();
            ctx.beginPath();
            ctx.arc(w / 2, h / 2, Math.max(r, 0.01), 0, Math.PI * 2);
            ctx.clip();
            full(ctx, b, w, h);
            ctx.restore();
        },
    },
    {
        id: "blur",
        name: "Blur",
        draw(ctx, a, b, p, w, h) {
            const k = 1 - Math.abs(p - 0.5) * 2;
            const px = Math.round(k * Math.max(w, h) * 0.02);
            ctx.save();
            ctx.filter = px > 0 ? `blur(${px}px)` : "none";
            full(ctx, a, w, h);
            full(ctx, b, w, h, ease.inOut(p));
            ctx.restore();
        },
    },
    {
        id: "spin",
        name: "Quick spin",
        draw(ctx, a, b, p, w, h) {
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, w, h);
            const t = ease.inOut(p);
            const src = p < 0.5 ? a : b;
            const ang = (p < 0.5 ? t : t - 1) * Math.PI * 0.5;
            const k = 1 - Math.abs(p - 0.5) * 2;
            const s = 1 + k * 0.6;
            ctx.save();
            ctx.filter = k > 0.05 ? `blur(${Math.round(k * Math.max(w, h) * 0.012)}px)` : "none";
            ctx.translate(w / 2, h / 2);
            ctx.rotate(ang);
            ctx.scale(s, s);
            ctx.drawImage(src, -w / 2, -h / 2, w, h);
            ctx.restore();
        },
    },
    {
        id: "blinds",
        name: "Blinds",
        draw(ctx, a, b, p, w, h) {
            const n = 8;
            full(ctx, a, w, h);
            ctx.save();
            ctx.beginPath();
            const bw = w / n;
            for (let i = 0; i < n; i++) {
                const local = clamp((p * 1.6 - i * (0.6 / n)) / 1);
                const cw = bw * ease.inOut(local);
                ctx.rect(i * bw, 0, cw + 0.5, h);
            }
            ctx.clip();
            full(ctx, b, w, h);
            ctx.restore();
        },
    },
    {
        id: "glitch",
        name: "Glitch",
        draw(ctx, a, b, p, w, h, frame = 0) {
            const k = 1 - Math.abs(p - 0.5) * 2; // intensidad máxima a la mitad
            const src = rand(frame * 3.1 + 7) < p ? b : a;
            full(ctx, src, w, h);
            if (k < 0.05) return;
            const slices = 6 + Math.round(k * 10);
            for (let i = 0; i < slices; i++) {
                const y = rand(frame * 1.7 + i * 9.3) * h;
                const sh = Math.max(2, rand(frame * 2.3 + i) * h * 0.08 * k);
                const dx = (rand(frame + i * 4.4) - 0.5) * w * 0.25 * k;
                const s2 = rand(i * 5.1 + frame) < 0.5 ? a : b;
                ctx.drawImage(s2, 0, y, w, sh, dx, y, w, sh);
            }
            // separación RGB
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            ctx.globalAlpha = 0.25 * k;
            ctx.fillStyle = "#ff0040";
            ctx.fillRect(w * 0.01 * k, 0, w, h);
            ctx.fillStyle = "#00e5ff";
            ctx.fillRect(-w * 0.01 * k, 0, w, h);
            ctx.restore();
        },
    },
];

const scratchCache = new Map();
function scratch(w, h, key) {
    let c = scratchCache.get(key);
    if (!c) {
        c = document.createElement("canvas");
        scratchCache.set(key, c);
    }
    if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
    }
    return c;
}

function getTransition(id) {
    return TRANSITIONS.find((t) => t.id === id) || TRANSITIONS[0];
}

// ===================== engine.js =====================
// Motor de mezcla: reproduce el clip A, cruza al clip B con la transición elegida
// y (opcionalmente) graba el resultado con MediaRecorder. Todo ocurre en tiempo real
// dentro del navegador, sin servidores.


const FPS = 30;
const MAX_LONG_SIDE = 1920;

const isImageFile = (file) =>
    /^image\//.test(file.type) || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(file.name);

// Carga un video o una imagen. Las imágenes se envuelven en StillClip, que imita la
// interfaz de <video> (duration, currentTime, play, pause, ended) para que el motor las
// trate igual que un clip.
function loadClip(file, stillSeconds = 3) {
    return isImageFile(file) ? loadImage(file, stillSeconds) : loadVideo(file);
}

function loadError(file) {
    const err = new Error(t("err.load", { name: file.name }));
    err.i18n = ["err.load", { name: file.name }]; // para retraducirlo si cambia el idioma
    return err;
}

function loadVideo(file) {
    return new Promise((resolve, reject) => {
        const v = document.createElement("video");
        v.preload = "auto";
        v.playsInline = true;
        v.crossOrigin = "anonymous";
        v.src = URL.createObjectURL(file);
        v.onloadeddata = () => resolve(v);
        v.onerror = () => reject(loadError(file));
    });
}

async function loadImage(file, seconds) {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    try {
        await img.decode();
    } catch {
        throw loadError(file);
    }
    if (!img.naturalWidth) throw loadError(file);
    return new StillClip(img, seconds);
}

// Imagen fija con "reloj" propio: avanza en tiempo real mientras está en reproducción.
class StillClip extends EventTarget {
    constructor(img, seconds) {
        super();
        this.isStill = true;
        this.image = img;
        this.videoWidth = img.naturalWidth;
        this.videoHeight = img.naturalHeight;
        this.duration = seconds;
        this.readyState = 4;
        this.muted = true;
        this._offset = 0;
        this._since = 0;
        this._playing = false;
    }
    get currentTime() {
        const t = this._playing ? this._offset + (performance.now() - this._since) / 1000 : this._offset;
        return Math.min(t, this.duration);
    }
    set currentTime(t) {
        this._offset = Math.max(0, Math.min(t, this.duration));
        this._since = performance.now();
        setTimeout(() => this.dispatchEvent(new Event("seeked")));
    }
    get ended() {
        return this.currentTime >= this.duration;
    }
    play() {
        if (!this._playing) {
            this._since = performance.now();
            this._playing = true;
        }
        return Promise.resolve();
    }
    pause() {
        this._offset = this.currentTime;
        this._playing = false;
    }
}

// Tamaños de salida. "auto" = como el clip A (lado largo máx. 1920 px).
const SIZES = {
    auto: null,
    "1920x1080": { w: 1920, h: 1080 },
    "1280x720": { w: 1280, h: 720 },
    "1080x1920": { w: 1080, h: 1920 },
    "1080x1350": { w: 1080, h: 1350 },
    "1080x1080": { w: 1080, h: 1080 },
};

function outputSize(clip, preset = "auto", maxLongSide = MAX_LONG_SIDE) {
    if (SIZES[preset]) return { ...SIZES[preset] };
    let w = clip?.videoWidth || 1280;
    let h = clip?.videoHeight || 720;
    const s = Math.min(1, maxLongSide / Math.max(w, h));
    // los códecs piden dimensiones pares
    w = Math.round((w * s) / 2) * 2;
    h = Math.round((h * s) / 2) * 2;
    return { w, h };
}

// Bitrate proporcional a los píxeles (≈12 Mbps en 1920×1080), mínimo 2 Mbps
const bitrateFor = (w, h) => Math.max(2_000_000, Math.round(w * h * FPS * 0.19));

// Duración total del resultado en segundos (para mostrar el peso estimado)
function resultSeconds(a, b, duration, mode, handle) {
    const d = Math.min(duration, a.duration, b.duration);
    if (mode !== "segment") return a.duration + b.duration - d;
    return Math.min(a.duration - d, handle) + Math.min(b.duration, d + handle);
}

// Dibuja la fuente en el lienzo según el ajuste:
//  cover   = llena el cuadro y recorta lo que sobra
//  contain = la muestra entera con barras negras
//  blur    = la muestra entera sobre una copia ampliada y desenfocada (sin barras)
let blurBuf = null;
function drawFit(ctx, src, w, h, fit = "cover") {
    const img = src.isStill ? src.image : src;
    const sw = src.videoWidth || src.width;
    const sh = src.videoHeight || src.height;
    if (!sw || !sh) return;
    const cover = Math.max(w / sw, h / sh);
    const contain = Math.min(w / sw, h / sh);
    if (fit === "cover" || Math.abs(cover - contain) < 1e-3) {
        ctx.drawImage(img, (w - sw * cover) / 2, (h - sh * cover) / 2, sw * cover, sh * cover);
        return;
    }
    if (fit === "blur") {
        // Desenfoque barato y compatible: reducir a 24 px y volver a ampliar suavizado
        blurBuf ||= Object.assign(document.createElement("canvas"), { width: 24, height: 24 });
        blurBuf.getContext("2d").drawImage(img, 0, 0, 24, 24);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(blurBuf, -w * 0.05, -h * 0.05, w * 1.1, h * 1.1);
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
    } else {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(img, (w - sw * contain) / 2, (h - sh * contain) / 2, sw * contain, sh * contain);
}

function pickMimeType() {
    const candidates = [
        "video/mp4;codecs=avc1.640028,mp4a.40.2",
        "video/mp4;codecs=avc1,mp4a",
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm",
    ];
    return candidates.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || "";
}

function seek(v, t) {
    return new Promise((resolve) => {
        if (Math.abs(v.currentTime - t) < 0.001 && v.readyState >= 2) return resolve();
        v.addEventListener("seeked", () => resolve(), { once: true });
        v.currentTime = t;
    });
}

/**
 * Reproduce (y opcionalmente graba) A -> transición -> B.
 * opts: { a, b, canvas, transitionId, duration, mode: "full" | "segment", handle, record,
 *         audio: boolean, fit: "cover" | "contain" | "blur", onProgress(fraction), signal (AbortSignal), bitrate }
 * a y b pueden ser <video> o StillClip (imagen fija).
 * Devuelve un Blob si record = true.
 */
async function run(opts) {
    const { a, b, canvas, transitionId, mode = "full", handle = 1, record = false, onProgress, signal, fit = "cover" } = opts;
    // Sin audio si ninguno de los dos clips es un video (dos imágenes)
    const audio = opts.audio !== false && !!opts.audioContext && !(a.isStill && b.isStill);
    const tr = getTransition(transitionId);
    const d = Math.min(opts.duration, a.duration, b.duration);
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext("2d");

    const aOut = a.duration;
    const tCross = aOut - d; // momento (en tiempo de A) en que arranca B
    const aIn = mode === "segment" ? Math.max(0, tCross - handle) : 0;
    const bOut = mode === "segment" ? Math.min(b.duration, d + handle) : b.duration;
    const total = aOut - aIn + (bOut - d);

    // Búferes del tamaño de salida: las transiciones trabajan con estos lienzos
    const bufA = Object.assign(document.createElement("canvas"), { width: w, height: h });
    const bufB = Object.assign(document.createElement("canvas"), { width: w, height: h });
    const cA = bufA.getContext("2d");
    const cB = bufB.getContext("2d");

    await Promise.all([seek(a, aIn), seek(b, 0)]);
    a.pause();
    b.pause();

    // --- Audio: cruce de volumen con WebAudio ---
    let ac, gA, gB, dest;
    if (audio) {
        ac = opts.audioContext;
        // Una imagen no tiene sonido: su ganancia queda sin fuente (silencio)
        const srcA = a.isStill ? null : getSource(ac, a);
        const srcB = b.isStill ? null : getSource(ac, b);
        gA = ac.createGain();
        gB = ac.createGain();
        gB.gain.value = 0;
        srcA?.connect(gA);
        srcB?.connect(gB);
        if (record) {
            dest = ac.createMediaStreamDestination();
            gA.connect(dest);
            gB.connect(dest);
        } else {
            gA.connect(ac.destination);
            gB.connect(ac.destination);
        }
        if (ac.state === "suspended") await ac.resume();
    }
    a.muted = !audio;
    b.muted = !audio;

    // --- Grabación ---
    let recorder;
    const chunks = [];
    const mimeType = pickMimeType();
    if (record) {
        const stream = canvas.captureStream(FPS);
        if (dest) dest.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
        recorder = new MediaRecorder(stream, {
            mimeType: mimeType || undefined,
            videoBitsPerSecond: opts.bitrate || bitrateFor(w, h),
            audioBitsPerSecond: 192_000,
        });
        recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    }

    // primer cuadro antes de arrancar para que el video no empiece en negro
    drawFit(ctx, a, w, h, fit);
    if (recorder) recorder.start(250);
    await a.play();

    let phase = 1; // 1 = sólo A, 2 = transición, 3 = sólo B
    let frame = 0;
    let bStarted = false;

    await new Promise((resolve, reject) => {
        const tick = () => {
            if (signal?.aborted) return finish();
            frame++;
            if (phase === 1 && a.currentTime >= tCross) {
                phase = 2;
            }
            if (phase >= 2 && !bStarted) {
                bStarted = true;
                b.play().catch(reject);
            }
            if (phase === 1) {
                drawFit(ctx, a, w, h, fit);
            } else if (phase === 2) {
                const p = Math.min(1, b.currentTime / d);
                drawFit(cA, a, w, h, fit);
                drawFit(cB, b, w, h, fit);
                ctx.save();
                ctx.clearRect(0, 0, w, h);
                tr.draw(ctx, bufA, bufB, p, w, h, frame);
                ctx.restore();
                if (gA) {
                    gA.gain.value = Math.cos((p * Math.PI) / 2); // cruce de igual potencia
                    gB.gain.value = Math.sin((p * Math.PI) / 2);
                }
                if (p >= 1 || a.ended) {
                    phase = 3;
                    a.pause();
                    if (gA) {
                        gA.gain.value = 0;
                        gB.gain.value = 1;
                    }
                }
            } else {
                drawFit(ctx, b, w, h, fit);
                if (b.currentTime >= bOut || b.ended) return finish();
            }
            const elapsed = phase === 1 ? a.currentTime - aIn : aOut - aIn - d + b.currentTime;
            onProgress?.(Math.min(1, elapsed / total));
            schedule(tick);
        };
        const finish = () => {
            a.pause();
            b.pause();
            resolve();
        };
        schedule(tick);
    });

    if (gA) {
        gA.disconnect();
        gB.disconnect();
    }

    if (!recorder) return null;
    const blob = await new Promise((resolve) => {
        recorder.onstop = () => resolve(new Blob(chunks, { type: (mimeType || "video/webm").split(";")[0] }));
        recorder.stop();
    });
    // MediaRecorder no escribe la duración en los WebM; la añadimos para que los editores la lean bien
    if (blob.type === "video/webm") return fixWebmDuration(blob, total * 1000, { logger: false });
    return blob;
}

// requestAnimationFrame se congela si el panel queda oculto; usamos un temporizador de respaldo
function schedule(fn) {
    if (document.visibilityState === "visible") requestAnimationFrame(fn);
    else setTimeout(fn, 1000 / FPS);
}

// Un <video> sólo admite un MediaElementSource en toda su vida: lo reutilizamos
const sources = new WeakMap();
function getSource(ac, v) {
    let s = sources.get(v);
    if (!s) {
        s = ac.createMediaElementSource(v);
        sources.set(v, s);
    }
    return s;
}

// ===================== index.js =====================
addOnUISdk.ready.then(() => {
    const $ = (id) => document.getElementById(id);

    // ---------- Idioma ----------
    // Express informa su idioma (p. ej. "es-ES"); fuera de Express se usa el del navegador.
    // Mientras no haya SDK se usa el idioma del navegador (inglés si no está traducido).
    let addOnUISdk = null;
    safe(() => setLocale(navigator.language));

    function safe(fn) {
        try {
            return fn();
        } catch (e) {
            console.warn("TransitionsPlus+:", e);
        }
    }

    // Conecta con Adobe Express. Nunca deja el panel vacío: ante cualquier error se queda
    // con el idioma del navegador y el modo de descarga.
    async function connectSdk() {
        try {
            const sdk = await loadSdk();
            await Promise.race([
                sdk.ready,
                new Promise((_, reject) => setTimeout(() => reject(new Error("SDK ready timeout")), 15000)),
            ]);
            addOnUISdk = sdk;
            safe(() => setLocale(sdk.app?.ui?.locale || navigator.language));
            safe(() =>
                sdk.app?.on?.("localechange", (data) => {
                    safe(() => setLocale(data?.locale || sdk.app?.ui?.locale));
                    renderTexts();
                })
            );
        } catch (e) {
            console.warn("TransitionsPlus+: sin SDK de Adobe Express", e);
        }
        renderTexts();
        refresh(true);
    }

    const state = {
        a: null,
        b: null,
        transition: TRANSITIONS[0].id,
        busy: false,
        abort: null,
        audioContext: null,
        lastUrl: null,
        // Lo último que se mostró, para poder volver a traducirlo si cambia el idioma
        lastStatus: ["st.pick", {}],
        info: { A: null, B: null },
    };

    // ---------- Selección de clips ----------
    function setupDrop(key) {
        const input = $(`file${key}`);
        const drop = $(`drop${key}`);
        const handle = async (file) => {
            if (!file) return;
            setInfo(key, ["clip.loading", {}]);
            try {
                const v = await loadClip(file, +$("still").value);
                state[key.toLowerCase()] = v;
                setInfo(key, [v.isStill ? "clip.image" : "clip.info", { name: file.name, secs: () => num(v.duration) }]);
                drop.classList.add("ready");
                drawStill();
            } catch (e) {
                state[key.toLowerCase()] = null;
                setInfo(key, e.i18n || ["st.failed", { msg: e.message }]);
                drop.classList.remove("ready");
            }
            renderTexts();
            updateEstimate();
            refresh(true);
        };
        input.addEventListener("change", () => handle(input.files[0]));
        drop.addEventListener("dragover", (e) => {
            e.preventDefault();
            drop.classList.add("over");
        });
        drop.addEventListener("dragleave", () => drop.classList.remove("over"));
        drop.addEventListener("drop", (e) => {
            e.preventDefault();
            drop.classList.remove("over");
            handle(e.dataTransfer.files[0]);
        });
    }
    setupDrop("A");
    setupDrop("B");

    // [clave, parámetros]; un parámetro puede ser función para formatearlo con el idioma actual
    function tr([key, params]) {
        const p = {};
        for (const k in params) p[k] = typeof params[k] === "function" ? params[k]() : params[k];
        return t(key, p);
    }

    function setInfo(key, msg) {
        state.info[key] = msg;
        renderInfo(key);
    }

    // ---------- Galería de transiciones con miniaturas animadas ----------
    const thumbs = [];
    const demoA = demoFrame("#ff7a59", "#ffc15e", "A");
    const demoB = demoFrame("#3d5afe", "#00c2d1", "B");

    TRANSITIONS.forEach((t, i) => {
        const tile = document.createElement("button");
        tile.className = "tile";
        tile.type = "button";
        tile.setAttribute("role", "radio");
        tile.setAttribute("aria-checked", String(i === 0));
        tile.tabIndex = i === 0 ? 0 : -1;
        const c = Object.assign(document.createElement("canvas"), { width: 160, height: 90 });
        const label = document.createElement("span");
        label.dataset.i18n = `tr.${t.id}`;
        tile.append(c, label);
        tile.addEventListener("click", () => select(t.id));
        tile.addEventListener("keydown", (e) => {
            const dir = { ArrowRight: 1, ArrowDown: 3, ArrowLeft: -1, ArrowUp: -3 }[e.key];
            if (!dir) return;
            e.preventDefault();
            const next = TRANSITIONS[(i + dir + TRANSITIONS.length) % TRANSITIONS.length];
            select(next.id);
            thumbs.find((x) => x.id === next.id).tile.focus();
        });
        $("grid").append(tile);
        thumbs.push({ id: t.id, tile, ctx: c.getContext("2d"), t });
    });

    function select(id) {
        state.transition = id;
        thumbs.forEach((x) => {
            x.tile.setAttribute("aria-checked", String(x.id === id));
            x.tile.tabIndex = x.id === id ? 0 : -1;
        });
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let thumbFrame = 0;
    function animateThumbs(now) {
        thumbFrame++;
        const cycle = 2200;
        const ph = (now % cycle) / cycle; // 0..1
        const p = reduceMotion ? 0.5 : Math.min(1, Math.max(0, (ph - 0.2) / 0.6));
        for (const x of thumbs) {
            x.ctx.save();
            x.ctx.clearRect(0, 0, 160, 90);
            x.t.draw(x.ctx, demoA, demoB, p, 160, 90, Math.floor(thumbFrame / 2));
            x.ctx.restore();
        }
        if (!reduceMotion) requestAnimationFrame(animateThumbs);
    }
    requestAnimationFrame(animateThumbs);

    function demoFrame(c1, c2, label) {
        const c = Object.assign(document.createElement("canvas"), { width: 160, height: 90 });
        const g = c.getContext("2d");
        const grad = g.createLinearGradient(0, 0, 160, 90);
        grad.addColorStop(0, c1);
        grad.addColorStop(1, c2);
        g.fillStyle = grad;
        g.fillRect(0, 0, 160, 90);
        g.fillStyle = "rgba(255,255,255,0.9)";
        g.font = "bold 40px sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(label, 80, 47);
        return c;
    }

    // ---------- Ajustes ----------
    const mode = () => document.querySelector('input[name="mode"]:checked').value;
    const showSeconds = (id) => ($(`${id}Out`).textContent = `${num(+$(id).value)} s`);
    $("duration").addEventListener("input", () => showSeconds("duration"));
    $("handle").addEventListener("input", () => showSeconds("handle"));
    // Duración de las imágenes fijas: se aplica en vivo a los clips que sean imagen
    $("still").addEventListener("input", () => {
        showSeconds("still");
        for (const k of ["A", "B"]) {
            const c = state[k.toLowerCase()];
            if (c?.isStill) {
                c.duration = +$("still").value;
                renderInfo(k);
            }
        }
        updateEstimate();
    });
    for (const id of ["duration", "handle", "size", "fit"]) $(id).addEventListener("input", () => {
        updateEstimate();
        if (id === "size" || id === "fit") drawStill();
    });
    document.querySelectorAll('input[name="mode"]').forEach((r) =>
        r.addEventListener("change", () => {
            $("handleRow").hidden = mode() !== "segment";
            updateEstimate();
        })
    );

    // Muestra el tamaño, la duración y el peso aproximado del video que se va a crear
    function updateEstimate() {
        const { a, b } = state;
        const anyStill = a?.isStill || b?.isStill;
        $("stillRow").hidden = !anyStill;
        $("audioRow").hidden = !!(a?.isStill && b?.isStill);
        if (!a || !b) {
            $("estimate").textContent = "";
            return;
        }
        const { w, h } = outputSize(a, $("size").value);
        const secs = resultSeconds(a, b, +$("duration").value, mode(), +$("handle").value);
        const mb = (bitrateFor(w, h) * secs) / 8e6;
        $("estimate").textContent = t("estimate", { w, h, secs: num(secs), mb: num(Math.max(0.1, mb)) });
    }

    function renderInfo(key) {
        const msg = state.info[key];
        $(`info${key}`).textContent = msg ? tr(msg) : t(key === "A" ? "clip.a" : "clip.b");
    }

    function refresh(updateStatus = false) {
        const ready = state.a && state.b && !state.busy;
        $("previewBtn").disabled = !ready;
        $("insertBtn").disabled = !ready;
        $("cancelBtn").hidden = !state.busy;
        if (!state.busy && updateStatus) {
            if (!state.a || !state.b) status("st.pick");
            else status(addOnUISdk ? "st.ready" : "st.readyTest");
        }
        $("insertBtn").textContent = t(addOnUISdk ? "btn.insert" : "btn.create");
    }

    function status(key, params = {}) {
        state.lastStatus = [key, params];
        $("status").textContent = tr(state.lastStatus);
    }

    // Pone todos los textos en el idioma actual (al abrir y cuando Express cambia de idioma)
    function renderTexts() {
        translatePage();
        setInfo("A", state.info.A);
        setInfo("B", state.info.B);
        showSeconds("duration");
        showSeconds("handle");
        showSeconds("still");
        updateEstimate();
        status(...state.lastStatus);
        refresh();
    }

    function sizeCanvas() {
        const { w, h } = outputSize(state.a, $("size").value);
        const c = $("preview");
        if (c.width !== w || c.height !== h) {
            c.width = w;
            c.height = h;
        }
    }

    function drawStill() {
        if (!state.a) return;
        sizeCanvas();
        const c = $("preview");
        const g = c.getContext("2d");
        g.clearRect(0, 0, c.width, c.height);
        drawFit(g, state.a, c.width, c.height, $("fit").value);
    }

    function audioCtx() {
        if (!state.audioContext) state.audioContext = new AudioContext();
        return state.audioContext;
    }

    async function go(record) {
        state.busy = true;
        state.abort = new AbortController();
        refresh();
        sizeCanvas();
        $("progressWrap").hidden = false;
        $("progressBar").style.width = "0%";
        $("downloadLink").hidden = true;
        const audio = $("audio").checked;
        status(record ? "st.creating" : "st.previewing");
        try {
            const blob = await run({
                a: state.a,
                b: state.b,
                canvas: $("preview"),
                transitionId: state.transition,
                fit: $("fit").value,
                duration: +$("duration").value,
                mode: record ? mode() : "segment",
                handle: record ? +$("handle").value : 1,
                record,
                audio,
                audioContext: audio ? audioCtx() : null,
                signal: state.abort.signal,
                onProgress: (f) => ($("progressBar").style.width = `${Math.round(f * 100)}%`),
            });
            if (state.abort.signal.aborted) {
                status("st.cancelled");
            } else if (record && blob) {
                await deliver(blob);
            } else {
                status("st.previewDone");
            }
        } catch (e) {
            console.error(e);
            status("st.failed", { msg: e.message || e });
        } finally {
            state.busy = false;
            $("progressWrap").hidden = true;
            refresh();
        }
    }

    async function deliver(blob) {
        const ext = blob.type.includes("mp4") ? "mp4" : "webm";
        const name = `TransitionsPlus-${state.transition}.${ext}`;
        if (state.lastUrl) URL.revokeObjectURL(state.lastUrl);
        state.lastUrl = URL.createObjectURL(blob);
        const link = $("downloadLink");
        link.href = state.lastUrl;
        link.download = name;
        link.hidden = false;

        if (!addOnUISdk) {
            status("st.created", { mb: () => num(blob.size / 1e6) });
            link.click();
            return;
        }
        status("st.inserting");
        try {
            await addOnUISdk.app.document.addVideo(blob, { title: name });
            status("st.inserted");
        } catch (e) {
            console.error(e);
            status("st.rejected", { msg: e.message || e });
        }
    }

    $("previewBtn").addEventListener("click", () => go(false));
    $("insertBtn").addEventListener("click", () => go(true));
    $("cancelBtn").addEventListener("click", () => state.abort?.abort());

    renderTexts();
    refresh(true);
    connectSdk();
});
