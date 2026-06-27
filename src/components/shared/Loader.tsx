"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const TERMINAL_LOGS = [
  "root@isa-shaikh:~# ./mitigate_breach.sh --vector=phishing_payload",
  "[!] CRITICAL: UNAUTHORIZED ACCOUNT HIJACK DETECTED [SIG: VIVIAN_LEE_ATTACK_VECTOR]",
  "[*] INITIALIZING NETWORK FORENSICS ON MALICIOUS PROXY...",
  "[*] EXTRACTING TAMPERED JWT PAYLOADS & SESSION STATES...",
  "[*] BYPASSING COMPROMISED AUTHENTICATION HOOKS... SUCCESS.",
  "[*] LOCALIZING DATA LOSS BUFFER: 2 YEARS OF ENGINE SPECIFICATIONS DETECTED.",
  "[+] INITIATING HARDWARE-LEVEL MEMORY ADAPTATION & DATA RECOVERY STREAM...",
  "[+] RECOVERING VIRAL METRICS (10K+ IMPRESSIONS / COMMUNITY ACCESS PARITY)... 100%",
  "[SUCCESS] FOOTPRINT ISOLATED. INJECTING IMMUTABLE PORTFOLIO CORE INSTANCE.",
  "root@isa-shaikh:~# boot --env=production --render=isa_shaikh_sandbox",
] as const;

// Authentic Linux dmesg kernel boot timestamps
const KERNEL_TIMESTAMPS = [
  "  0.000000",
  "  0.042183",
  "  0.085341",
  "  0.112938",
  "  0.183492",
  "  0.245102",
  "  0.310499",
  "  0.384210",
  "  0.421034",
  "  0.502391",
] as const;

const LINE_DELAY_MS = 80;
const POWER_DOWN_DELAY_MS = 150;
const POWER_DOWN_DURATION_SECONDS = 0.34;

export default function Loader() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isPoweringDown, setIsPoweringDown] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  const visibleLogs = useMemo(
    () => TERMINAL_LOGS.slice(0, visibleCount),
    [visibleCount],
  );

  useEffect(() => {
    const timers: number[] = [];

    TERMINAL_LOGS.forEach((_, index) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleCount(index + 1);
        }, index * LINE_DELAY_MS),
      );
    });

    timers.push(
      window.setTimeout(
        () => setIsPoweringDown(true),
        (TERMINAL_LOGS.length - 1) * LINE_DELAY_MS + POWER_DOWN_DELAY_MS,
      ),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <AnimatePresence>
      {isMounted ? (
        <motion.div
          className="fixed inset-0 z-[999] origin-center overflow-hidden bg-[#0a0a0c] font-mono text-[var(--theme-color)] selection:bg-[var(--theme-color)]/30 flex items-center justify-center p-4 sm:p-8"
          animate={
            isPoweringDown
              ? {
                  opacity: [1, 1, 0.98],
                  scaleX: [1, 1, 0],
                  scaleY: [1, 0.018, 0.018],
                }
              : { opacity: 1, scaleX: 1, scaleY: 1 }
          }
          initial={{ opacity: 1, scaleX: 1, scaleY: 1 }}
          onAnimationComplete={() => {
            if (isPoweringDown) {
              setIsMounted(false);
            }
          }}
          transition={{
            duration: POWER_DOWN_DURATION_SECONDS,
            ease: [0.76, 0, 0.24, 1],
            times: [0, 0.58, 1],
          }}
        >
          {/* Authentic Terminal Window Container */}
          <div className="relative w-full max-w-5xl rounded-lg border border-white/10 bg-[#050505] shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col h-[85vh] sm:h-auto sm:min-h-[60vh]">
            
            {/* Linux GUI Window Header */}
            <div className="flex w-full items-center justify-between bg-zinc-900/80 px-4 py-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500/80 shadow-inner" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80 shadow-inner" />
                <div className="h-3 w-3 rounded-full bg-green-500/80 shadow-inner" />
              </div>
              <div className="text-xs font-semibold tracking-wider text-zinc-400">
                root@isa-shaikh: ~/system_recovery
              </div>
              <div className="w-12"></div> {/* Spacer for centering */}
            </div>

            {/* Terminal Content Area */}
            <div className="relative flex-1 overflow-hidden p-4 sm:p-6 text-[0.7rem] sm:text-xs md:text-sm tracking-wide">
              {/* Subtle CRT Scanline Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(var(--theme-shadow-rgb),0.03)_1px,transparent_1px)] bg-[size:100%_3px]" />

              <div className="relative z-10 space-y-2">
                {visibleLogs.map((log, index) => {
                  const isFinalLine = index === TERMINAL_LOGS.length - 1;
                  const isCommand = log.startsWith("root@");
                  const isError = log.includes("[!] CRITICAL");

                  return (
                    <motion.div
                      className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-[var(--theme-color)]"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.1, ease: "easeOut" }}
                      key={`${KERNEL_TIMESTAMPS[index]}-${log}`}
                    >
                      {/* Kernel Timestamp - Hidden on purely command lines for accuracy */}
                      <span className={`shrink-0 text-zinc-500 ${isCommand ? 'invisible' : 'visible'} hidden sm:inline-block`}>
                        [{KERNEL_TIMESTAMPS[index]}]
                      </span>
                      
                      {/* Log Content */}
                      <span className={`break-words ${isError ? 'text-red-400' : 'text-[var(--theme-color)]'}`}>
                        {log}
                        {isFinalLine ? (
                          <motion.span
                            aria-hidden="true"
                            className="ml-1 inline-block w-2 sm:w-2.5 h-4 sm:h-5 bg-[var(--theme-color)] align-middle"
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{
                              duration: 0.8,
                              ease: "linear",
                              repeat: Infinity,
                            }}
                          />
                        ) : null}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Extreme Power Down CRT Flash */}
          {isPoweringDown ? (
            <motion.div
              aria-hidden="true"
              className="absolute left-0 top-1/2 z-30 h-px w-full -translate-y-1/2 bg-[var(--theme-color)] shadow-[0_0_20px_var(--theme-color),0_0_50px_rgba(var(--theme-shadow-rgb),1)]"
              initial={{ opacity: 0, scaleY: 1 }}
              animate={{ opacity: [0, 1, 1, 0], scaleY: [1, 15, 3, 1] }}
              transition={{
                duration: POWER_DOWN_DURATION_SECONDS,
                ease: [0.76, 0, 0.24, 1],
                times: [0, 0.2, 0.8, 1],
              }}
            />
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
} 