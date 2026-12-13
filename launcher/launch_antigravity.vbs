' Silent Windows Launcher Wrapper for antigravity-neko-theme
' Origin attributions:
' - Antigravity Observer: https://github.com/yunjuanyunshu114-byte/antigravity-observer (MIT)
' - Antigravity Hakimi Theme: https://github.com/hillarybeasley8876-dot/antigravity-hakimi-theme (MIT)
Option Explicit

Function QuoteWinArg(ByVal arg)
  Dim needsQuotes, i, ch, bsCount, result
  needsQuotes = (Len(arg) = 0) Or (InStr(arg, " ") > 0) Or (InStr(arg, vbTab) > 0) Or (InStr(arg, """") > 0)
  If Not needsQuotes Then
    QuoteWinArg = arg
    Exit Function
  End If

  result = """"
  bsCount = 0
  For i = 1 To Len(arg)
    ch = Mid(arg, i, 1)
    If ch = "\" Then
      bsCount = bsCount + 1
    ElseIf ch = """" Then
      result = result & String(bsCount * 2 + 1, "\") & """"
      bsCount = 0
    Else
      If bsCount > 0 Then
        result = result & String(bsCount, "\")
        bsCount = 0
      End If
      result = result & ch
    End If
  Next
  If bsCount > 0 Then
    result = result & String(bsCount * 2, "\")
  End If
  QuoteWinArg = result & """"
End Function

Function ResolveNodeExe(ByVal fso, ByVal shell)
  Dim candidates, c, localApp, progFiles, progX86
  localApp = shell.ExpandEnvironmentStrings("%LOCALAPPDATA%")
  progFiles = shell.ExpandEnvironmentStrings("%ProgramFiles%")
  progX86 = shell.ExpandEnvironmentStrings("%ProgramFiles(x86)%")
  candidates = Array( _
    progFiles & "\nodejs\node.exe", _
    localApp & "\Programs\nodejs\node.exe", _
    progX86 & "\nodejs\node.exe" _
  )
  For Each c In candidates
    If fso.FileExists(c) Then
      ResolveNodeExe = c
      Exit Function
    End If
  Next
  ResolveNodeExe = "node.exe"
End Function

Dim shell, fso, scriptDir, nodeExe, launcherJs, cmd, i
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
nodeExe = ResolveNodeExe(fso, shell)
launcherJs = fso.BuildPath(scriptDir, "launch_antigravity.cjs")

cmd = QuoteWinArg(nodeExe) & " " & QuoteWinArg(launcherJs)
For i = 0 To WScript.Arguments.Count - 1
  cmd = cmd & " " & QuoteWinArg(WScript.Arguments(i))
Next

shell.Run cmd, 0, True
