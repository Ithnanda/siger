// Hook Stop Claude Code: Claude tidak boleh selesai bila repo SIGER masih punya
// perubahan yang belum di-commit atau commit yang belum di-push (keputusan pengguna, 27 Des 2026).
// Repo ditemukan dari letak file ini (<repo>/.claude/hooks/cek-git.mjs), jadi bisa dipanggil dari folder mana pun.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

function git(...args) {
  return execFileSync("git", ["-C", repo, ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
}

function coba(...args) {
  try {
    return git(...args);
  } catch {
    return null;
  }
}

let input = {};
try {
  input = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  input = {};
}

// Sudah diingatkan sekali di giliran ini: jangan menahan lagi supaya tidak berputar terus.
if (input.stop_hook_active || coba("rev-parse", "--is-inside-work-tree") !== "true") {
  process.exit(0);
}

const masalah = [];

const belumCommit = (coba("status", "--porcelain") ?? "").split("\n").filter(Boolean);
if (belumCommit.length > 0) {
  masalah.push(`${belumCommit.length} file berubah tetapi belum di-commit`);
}

const adaCommit = coba("rev-parse", "--verify", "HEAD") !== null;
const adaRemote = coba("remote", "get-url", "origin") !== null;
if (adaCommit && adaRemote) {
  const upstream = coba("rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}");
  if (upstream === null) {
    masalah.push("branch ini belum pernah di-push ke GitHub");
  } else {
    const jumlah = Number(coba("rev-list", "--count", "@{u}..HEAD") ?? "0");
    if (jumlah > 0) masalah.push(`${jumlah} commit belum di-push`);
  }
}

if (masalah.length > 0) {
  const catatanRemote = adaRemote
    ? "Push ke GitHub (hook .githooks/post-commit biasanya sudah melakukannya; bila gagal, jalankan `git push -u origin HEAD` dan laporkan errornya)."
    : "Remote GitHub belum dipasang, jadi cukup commit dulu dan beri tahu pengguna bahwa push menunggu repo GitHub dibuat.";
  process.stdout.write(
    JSON.stringify({
      decision: "block",
      reason:
        `Repo SIGER (${repo}): ${masalah.join("; ")}. ` +
        "Commit perubahan dengan pesan yang jelas (awali `wip:` bila pekerjaannya belum selesai), jangan commit file rahasia. " +
        catatanRemote,
    }),
  );
}
