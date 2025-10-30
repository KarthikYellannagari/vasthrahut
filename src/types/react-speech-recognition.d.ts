declare module 'react-speech-recognition' {
    export function useSpeechRecognition(options?: {
        transcribing?: boolean;
        clearTranscriptOnListen?: boolean;
        commands?: {
            command: string | string[] | RegExp;
            callback: (...args: any[]) => unknown;
            isFuzzyMatch?: boolean;
            fuzzyMatchingThreshold?: number;
            bestMatchOnly?: boolean;
        }[];
    }): {
        transcript: string;
        interimTranscript: string;
        finalTranscript: string;
        listening: boolean;
        resetTranscript: () => void;
        browserSupportsSpeechRecognition: boolean;
        isMicrophoneAvailable: boolean;
    };

    interface SpeechRecognition {
        getRecognition(): SpeechRecognition | null;
        startListening(options?: {
            continuous?: boolean;
            language?: string;
        }): Promise<void>;
        stopListening(): Promise<void>;
        abortListening(): Promise<void>;
        browserSupportsSpeechRecognition(): boolean;
        applyPolyfill(speechRecognitionPolyfill: any): void;
    }

    const SpeechRecognition: SpeechRecognition;

    export default SpeechRecognition;
}

declare module 'regenerator-runtime/runtime' {
    const regeneratorRuntime: any;
    export default regeneratorRuntime;
}
