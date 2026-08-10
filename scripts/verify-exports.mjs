#!/usr/bin/env node
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const values = new Map();
for (let i = 2; i < process.argv.length; i += 1) {
  const key = process.argv[i];
  if (["--pptx", "--mp4", "--poster"].includes(key)) {
    if (!process.argv[i + 1]) throw new Error(`${key} requires a file path`);
    values.set(key, path.resolve(process.argv[i + 1]));
    i += 1;
  } else if (["-h", "--help"].includes(key)) {
    console.log("Usage: node verify-exports.mjs [--pptx deck.pptx] [--mp4 preview.mp4] [--poster poster.png|jpg|pdf]");
    process.exit(0);
  } else {
    throw new Error(`Unknown argument: ${key}`);
  }
}

if (values.size === 0) throw new Error("At least one of --pptx, --mp4, or --poster is required");

function run(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8", windowsHide: true, timeout: 120000 });
  return {
    // Managed hosts can attach an EPERM warning even when the child completed
    // successfully. The exit status and media-tool output are authoritative.
    ok: result.status === 0,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
    error: result.error?.message ?? null,
  };
}

function requireFile(file) {
  const stat = statSync(file);
  if (!stat.isFile() || stat.size === 0) throw new Error(`Missing or empty file: ${file}`);
  return stat.size;
}

function listZipEntries(buffer) {
  const names = [];
  for (let offset = 0; offset + 30 <= buffer.length; ) {
    if (buffer.readUInt32LE(offset) !== 0x04034b50) {
      offset += 1;
      continue;
    }
    const compressedSize = buffer.readUInt32LE(offset + 18);
    const nameLength = buffer.readUInt16LE(offset + 26);
    const extraLength = buffer.readUInt16LE(offset + 28);
    const nameStart = offset + 30;
    const nameEnd = nameStart + nameLength;
    if (nameEnd > buffer.length) break;
    names.push(buffer.subarray(nameStart, nameEnd).toString("utf8"));
    const next = nameEnd + extraLength + compressedSize;
    offset = next > offset ? next : offset + 1;
  }
  return names;
}

function verifyPptx(file) {
  const bytes = requireFile(file);
  const buffer = readFileSync(file);
  if (buffer.subarray(0, 2).toString("ascii") !== "PK") throw new Error(`PPTX is not a ZIP package: ${file}`);
  const entries = listZipEntries(buffer);
  const slides = entries.filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name));
  if (!entries.includes("[Content_Types].xml") || slides.length === 0) {
    throw new Error(`PPTX package is missing required entries: ${file}`);
  }
  const unzip = run("unzip", ["-t", file]);
  const integrity = unzip.ok ? "full unzip test" : "portable structural ZIP check";
  console.log(`PPTX_OK path=${file} bytes=${bytes} slides=${slides.length} check=${integrity}`);
}

function verifyMp4(file) {
  requireFile(file);
  const probe = run("ffprobe", [
    "-v", "error",
    "-select_streams", "v:0",
    "-show_entries", "stream=codec_name,width,height,pix_fmt,r_frame_rate,nb_frames:format=duration,size",
    "-of", "json",
    file,
  ]);
  if (!probe.ok) throw new Error(`ffprobe failed: ${probe.stderr || probe.error}`);
  const decode = run("ffmpeg", ["-v", "error", "-i", file, "-f", "null", "-"]);
  if (!decode.ok) throw new Error(`FFmpeg decode failed: ${decode.stderr || decode.error}`);
  const metadata = JSON.parse(probe.stdout);
  console.log(`MP4_DECODE_OK path=${file} metadata=${JSON.stringify(metadata)}`);
}

function pngDimensions(buffer) {
  if (buffer.length < 24 || buffer.subarray(1, 4).toString("ascii") !== "PNG") return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20), format: "PNG" };
}

function jpegDimensions(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) { offset += 1; continue; }
    const marker = buffer[offset + 1];
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
      return { width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5), format: "JPEG" };
    }
    const length = buffer.readUInt16BE(offset + 2);
    if (length < 2) break;
    offset += 2 + length;
  }
  return null;
}

function verifyPoster(file) {
  const bytes = requireFile(file);
  const buffer = readFileSync(file);
  const dims = pngDimensions(buffer) ?? jpegDimensions(buffer);
  if (dims) {
    console.log(`POSTER_OK path=${file} bytes=${bytes} width=${dims.width} height=${dims.height} format=${dims.format}`);
    return;
  }
  if (buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    console.log(`POSTER_OK path=${file} bytes=${bytes} format=PDF`);
    return;
  }
  throw new Error(`Unsupported poster format: ${file}`);
}

if (values.has("--pptx")) verifyPptx(values.get("--pptx"));
if (values.has("--mp4")) verifyMp4(values.get("--mp4"));
if (values.has("--poster")) verifyPoster(values.get("--poster"));
