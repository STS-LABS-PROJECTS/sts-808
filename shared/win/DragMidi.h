// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The pattern leaves the plugin as a .mid file: written to %TEMP%\STS-ACID\STS-ACID Pattern.mid, then dragged with the
// system's drag and drop (the file, as Explorer would drag it), so any DAW that takes a .mid from the desktop takes it.
#pragma once
#include <string>
#include <vector>

namespace sts
{
std::vector<unsigned char> Base64Decode(const std::string& b64);
/** writes the file and runs the drag (UI thread, mouse button down); returns the file's path, empty on failure */
std::wstring DragMidiFile(const std::vector<unsigned char>& smf);
}
