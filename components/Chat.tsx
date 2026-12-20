"use client";

import { usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useUi } from "@/lib/i18n";

export function Chat() {
  const path = usePathname();
  const t = useUi();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [reply, setReply] = useState<string>(t.chatAsk);
  const answers: [RegExp, string][] = [
    [/انتساب|عضوية|بطاقة|membership|card/i, t.chatMember],
    [/انتخاب|ترشح|اقتراع|election|vote/i, t.chatVote],
    [/تدريب|وظيفة|صيدلية|training|job/i, t.chatJobs],
    [/مؤتمر|جدول|شهادة|conference|certificate/i, t.chatConf],
    [/لجنة|دورة|خانة|committee/i, t.chatCommittee],
    [/تبادل|ipsf|exchange/i, t.chatExchange],
    [/مال|ميزانية|صندوق|finance|money/i, t.chatMoney],
    [/دواء|جرعة|علاج|تشخيص|drug|dose|diagnos/i, t.chatDrug],
  ];

  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = answers.find(([rule]) => rule.test(text));
    setReply(found ? found[1] : t.chatUnknown);
    setText("");
  }

  if (path.startsWith("/admin")) return null;
  return (
    <div className="chat-dock">
      {open && (
        <form className="chat-panel" onSubmit={ask}>
          <strong>{t.chatTitle}</strong>
          <p className="muted">{reply}</p>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t.chatPh} />
        </form>
      )}
      <button className="btn" type="button" onClick={() => setOpen((v) => !v)}>
        {t.chatOpen}
      </button>
    </div>
  );
}
