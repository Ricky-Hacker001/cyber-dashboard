import { useEffect, useState } from "react";
import {
  Shield,
  Terminal,
  Wifi,
  Bug,
  Cpu,
  Trophy,
  Flame,
  Lock,
  CheckCircle,
} from "lucide-react";

export default function CyberRPGDashboard() {
  // =========================
  // MISSIONS DATABASE
  // =========================

  const defaultMissions = [
    {
      id: 1,
      title: "Install Kali Linux",
      category: "Linux",
      xp: 20,
      difficulty: "Easy",
      completed: false,
      link: "https://www.kali.org/get-kali/",
    },
    {
      id: 2,
      title: "Learn 20 Linux Commands",
      category: "Linux",
      xp: 30,
      difficulty: "Easy",
      completed: false,
      link: "https://linuxjourney.com/",
    },
    {
      id: 3,
      title: "Complete First TryHackMe Room",
      category: "Practice",
      xp: 50,
      difficulty: "Medium",
      completed: false,
      link: "https://tryhackme.com/",
    },
    {
      id: 4,
      title: "Solve First PortSwigger Lab",
      category: "Web Pentesting",
      xp: 60,
      difficulty: "Medium",
      completed: false,
      link: "https://portswigger.net/web-security",
    },
    {
      id: 5,
      title: "Setup Burp Suite",
      category: "Web Pentesting",
      xp: 40,
      difficulty: "Easy",
      completed: false,
      link: "https://portswigger.net/burp",
    },
    {
      id: 6,
      title: "Capture Packets Using Wireshark",
      category: "Networking",
      xp: 50,
      difficulty: "Medium",
      completed: false,
      link: "https://www.wireshark.org/",
    },
    {
      id: 7,
      title: "Run Nmap Scan",
      category: "Networking",
      xp: 40,
      difficulty: "Easy",
      completed: false,
      link: "https://nmap.org/",
    },
    {
      id: 8,
      title: "Setup ESP32 Development Board",
      category: "IoT",
      xp: 70,
      difficulty: "Hard",
      completed: false,
      link: "https://randomnerdtutorials.com/",
    },
  ];

  // =========================
  // LEARNING RESOURCES
  // =========================

  const resources = [
    {
      title: "PortSwigger Academy",
      type: "Web Pentesting",
      url: "https://portswigger.net/web-security",
    },
    {
      title: "TryHackMe",
      type: "Practice",
      url: "https://tryhackme.com/",
    },
    {
      title: "Hack The Box",
      type: "Advanced Labs",
      url: "https://www.hackthebox.com/",
    },
    {
      title: "Linux Journey",
      type: "Linux",
      url: "https://linuxjourney.com/",
    },
    {
      title: "Cisco Skills For All",
      type: "Networking",
      url: "https://skillsforall.com/",
    },
    {
      title: "OWASP",
      type: "Security",
      url: "https://owasp.org/",
    },
    {
      title: "LiveOverflow",
      type: "YouTube",
      url: "https://www.youtube.com/@LiveOverflow",
    },
    {
      title: "NahamSec",
      type: "Bug Bounty",
      url: "https://www.youtube.com/@NahamSec",
    },
  ];

  // =========================
  // STATE
  // =========================

  const [missions, setMissions] = useState(defaultMissions);
  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(0);
  const [streak, setStreak] = useState(1);

  // =========================
  // LOAD STORAGE
  // =========================

  useEffect(() => {
    const savedMissions = localStorage.getItem("missions");
    const savedXP = localStorage.getItem("xp");
    const savedCoins = localStorage.getItem("coins");
    const savedStreak = localStorage.getItem("streak");

    if (savedMissions) setMissions(JSON.parse(savedMissions));
    if (savedXP) setXp(Number(savedXP));
    if (savedCoins) setCoins(Number(savedCoins));
    if (savedStreak) setStreak(Number(savedStreak));
  }, []);

  // =========================
  // SAVE STORAGE
  // =========================

  useEffect(() => {
    localStorage.setItem("missions", JSON.stringify(missions));
    localStorage.setItem("xp", xp);
    localStorage.setItem("coins", coins);
    localStorage.setItem("streak", streak);
  }, [missions, xp, coins, streak]);

  // =========================
  // LEVEL SYSTEM
  // =========================

  const level = Math.floor(xp / 100) + 1;
  const currentXP = xp % 100;

  // =========================
  // COMPLETE MISSION
  // =========================

  const completeMission = (id, missionXP) => {
    const updated = missions.map((mission) =>
      mission.id === id
        ? { ...mission, completed: true }
        : mission
    );

    setMissions(updated);
    setXp((prev) => prev + missionXP);
    setCoins((prev) => prev + missionXP * 2);
  };

  // =========================
  // RESET
  // =========================

  const resetProgress = () => {
    localStorage.clear();
    window.location.reload();
  };

  // =========================
  // STATS
  // =========================

  const completedCount = missions.filter(
    (m) => m.completed
  ).length;

  const progress =
    (completedCount / missions.length) * 100;

  // =========================
  // ACHIEVEMENTS
  // =========================

  const achievements = [
    {
      title: "First Blood",
      unlocked: completedCount >= 1,
    },
    {
      title: "Linux Explorer",
      unlocked: xp >= 100,
    },
    {
      title: "Bug Hunter",
      unlocked: xp >= 300,
    },
    {
      title: "IoT Raider",
      unlocked: xp >= 500,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* HEADER */}

      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-8">
        <div>
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500 text-transparent bg-clip-text">
            CYBER RPG
          </h1>

          <p className="text-gray-400 mt-3 text-lg">
            Ethical Hacking • Bug Bounty • IoT • Red Team
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 w-full lg:w-[350px]">
          <div className="flex justify-between mb-3">
            <span className="text-gray-400">
              CURRENT LEVEL
            </span>

            <span className="text-green-400 font-bold">
              Lv. {level}
            </span>
          </div>

          <div className="w-full h-5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-400 to-cyan-500 transition-all duration-500"
              style={{
                width: `${currentXP}%`,
              }}
            />
          </div>

          <p className="mt-3 text-gray-400">
            {currentXP} / 100 XP
          </p>

          <div className="grid grid-cols-3 gap-3 mt-5">
            <div className="bg-zinc-800 rounded-2xl p-3 text-center">
              <Trophy className="mx-auto mb-2 text-yellow-400" />
              <p>{xp}</p>
              <span className="text-xs text-gray-400">
                XP
              </span>
            </div>

            <div className="bg-zinc-800 rounded-2xl p-3 text-center">
              <Flame className="mx-auto mb-2 text-orange-400" />
              <p>{streak}</p>
              <span className="text-xs text-gray-400">
                Streak
              </span>
            </div>

            <div className="bg-zinc-800 rounded-2xl p-3 text-center">
              <Shield className="mx-auto mb-2 text-cyan-400" />
              <p>{coins}</p>
              <span className="text-xs text-gray-400">
                Coins
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MISSIONS */}

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6">
          <h2 className="text-3xl font-bold mb-6 text-green-400">
            🔥 Missions
          </h2>

          <div className="space-y-4">
            {missions.map((mission) => (
              <div
                key={mission.id}
                className="bg-zinc-800 rounded-2xl p-5"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">
                      {mission.title}
                    </h3>

                    <div className="flex gap-2 mt-2">
                      <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs">
                        {mission.category}
                      </span>

                      <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-xs">
                        {mission.difficulty}
                      </span>
                    </div>

                    <p className="text-gray-400 mt-3">
                      +{mission.xp} XP
                    </p>
                  </div>

                  {mission.completed ? (
                    <div className="bg-green-500 text-black px-4 py-2 rounded-xl font-bold flex items-center gap-2">
                      <CheckCircle size={18} />
                      Done
                    </div>
                  ) : (
                    <button
                      onClick={() =>
                        completeMission(
                          mission.id,
                          mission.xp
                        )
                      }
                      className="bg-gradient-to-r from-green-400 to-cyan-500 text-black font-bold px-5 py-3 rounded-2xl hover:scale-105 transition"
                    >
                      Complete
                    </button>
                  )}
                </div>

                <a
                  href={mission.link}
                  target="_blank"
                  className="inline-block mt-4 text-cyan-400 hover:underline"
                >
                  Learn Resource →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ACHIEVEMENTS */}

        <div className="space-y-6">
          <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6">
            <h2 className="text-3xl font-bold mb-6 text-yellow-400">
              🏆 Achievements
            </h2>

            <div className="space-y-4">
              {achievements.map((achievement, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border ${
                    achievement.unlocked
                      ? "bg-green-500/10 border-green-500"
                      : "bg-zinc-800 border-zinc-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {achievement.unlocked ? (
                      <Trophy className="text-yellow-400" />
                    ) : (
                      <Lock className="text-gray-500" />
                    )}

                    <div>
                      <h3 className="font-bold">
                        {achievement.title}
                      </h3>

                      <p className="text-sm text-gray-400">
                        {achievement.unlocked
                          ? "Unlocked"
                          : "Locked"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* STATS */}

          <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6">
            <h2 className="text-3xl font-bold mb-6 text-cyan-400">
              ⚡ Progress
            </h2>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between mb-2">
                  <span>Overall Progress</span>
                  <span>{Math.floor(progress)}%</span>
                </div>

                <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-800 rounded-2xl p-4 text-center">
                  <Bug className="mx-auto mb-2 text-red-400" />
                  <p className="text-2xl font-bold">
                    {completedCount}
                  </p>
                  <span className="text-gray-400 text-sm">
                    Missions
                  </span>
                </div>

                <div className="bg-zinc-800 rounded-2xl p-4 text-center">
                  <Cpu className="mx-auto mb-2 text-purple-400" />
                  <p className="text-2xl font-bold">
                    {level}
                  </p>
                  <span className="text-gray-400 text-sm">
                    Level
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LEARNING PLATFORMS */}

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 mb-8">
        <h2 className="text-3xl font-bold mb-6 text-purple-400">
          📚 Learning Platforms
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {resources.map((resource, idx) => (
            <a
              key={idx}
              href={resource.url}
              target="_blank"
              className="bg-zinc-800 rounded-2xl p-5 hover:scale-105 transition border border-zinc-700"
            >
              <h3 className="font-bold text-lg">
                {resource.title}
              </h3>

              <p className="text-gray-400 mt-2 text-sm">
                {resource.type}
              </p>
            </a>
          ))}
        </div>
      </div>

      {/* TOOLS */}

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 mb-8">
        <h2 className="text-3xl font-bold mb-6 text-orange-400">
          🛠 Essential Tools
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Kali Linux",
            "Burp Suite",
            "Nmap",
            "Wireshark",
            "Metasploit",
            "OWASP ZAP",
            "Aircrack-ng",
            "Gobuster",
          ].map((tool, idx) => (
            <div
              key={idx}
              className="bg-zinc-800 rounded-2xl p-5 text-center border border-zinc-700"
            >
              <Terminal className="mx-auto mb-3 text-green-400" />

              <h3 className="font-bold">{tool}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* MONEY ROADMAP */}

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 mb-8">
        <h2 className="text-3xl font-bold mb-6 text-green-400">
          💰 Money Making Path
        </h2>

        <div className="grid md:grid-cols-4 gap-4">
          {[
            "Learn Linux & Networking",
            "Master Web Pentesting",
            "Start Bug Bounty Hunting",
            "Earn from Freelancing & Bounties",
          ].map((step, idx) => (
            <div
              key={idx}
              className="bg-zinc-800 rounded-2xl p-5 text-center border border-zinc-700"
            >
              <h3 className="font-bold">
                STEP {idx + 1}
              </h3>

              <p className="mt-3 text-gray-400">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}

      <div className="text-center py-10">
        <p className="text-gray-500 text-lg">
          BUILD • BREAK • FIX • DOCUMENT • REPEAT
        </p>

        <button
          onClick={resetProgress}
          className="mt-6 bg-red-500 hover:bg-red-400 text-black font-bold px-6 py-3 rounded-2xl"
        >
          Reset Progress
        </button>
      </div>
    </div>
  );
}