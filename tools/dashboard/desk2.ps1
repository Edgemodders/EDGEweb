# Moves an editor opened for a test to Windows' virtual desktop 2 (the owner's word, 2026-12-28: the owner works on Desktop 1). For every tool's session.
# -Id: the editor's process id (of its main window). Waits up to -Wait seconds for its window. Windows 11 24H2 and 25H2 only:
# the shell's interface has no public form; another build answers "no such interface" and nothing is moved.
param([Parameter(Mandatory)][int]$Id, [int]$Desktop = 2, [int]$Wait = 20)
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System; using System.Collections.Generic; using System.Runtime.InteropServices; using System.Text;
namespace Desk {
  [ComImport, InterfaceType(ComInterfaceType.InterfaceIsIUnknown), Guid("6D5140C1-7436-11CE-8034-00AA006009FA")]
  interface IServiceProvider10 { [return: MarshalAs(UnmanagedType.IUnknown)] object QueryService(ref Guid service, ref Guid riid); }
  [ComImport, InterfaceType(ComInterfaceType.InterfaceIsIUnknown), Guid("92CA9DCD-5622-4BBA-A805-5E9F541BD8C9")]
  interface IObjectArray { void GetCount(out int count); void GetAt(int index, ref Guid iid, [MarshalAs(UnmanagedType.IUnknown)] out object obj); }
  [ComImport, InterfaceType(ComInterfaceType.InterfaceIsIUnknown), Guid("1841C6D7-4F9D-42C0-AF41-8747538F10E5")]
  interface IViews { [PreserveSig] int GetViews(out IObjectArray a); [PreserveSig] int GetViewsByZOrder(out IObjectArray a); [PreserveSig] int GetViewsByAppUserModelId([MarshalAs(UnmanagedType.LPWStr)] string id, out IObjectArray a); [PreserveSig] int GetViewForHwnd(IntPtr hwnd, out IntPtr view); }
  [ComImport, InterfaceType(ComInterfaceType.InterfaceIsIUnknown), Guid("53F5CA0B-158F-4124-900C-057158060B27")]
  interface IManagerInternal { [PreserveSig] int GetCount(out int count); [PreserveSig] int MoveViewToDesktop(IntPtr view, IntPtr desktop); [PreserveSig] int CanViewMoveDesktops(IntPtr view, out int can); [PreserveSig] int GetCurrentDesktop(out IntPtr desktop); [PreserveSig] int GetDesktops(out IObjectArray desktops); }
  [ComImport, InterfaceType(ComInterfaceType.InterfaceIsIUnknown), Guid("A5CD92FF-29BE-454C-8D04-D82879FB3F1B")]
  interface IManager { [PreserveSig] int IsWindowOnCurrentVirtualDesktop(IntPtr hwnd, out int on); [PreserveSig] int GetWindowDesktopId(IntPtr hwnd, out Guid id); }
  public static class Mover {
    delegate bool Each(IntPtr h, IntPtr p);
    [DllImport("user32.dll")] static extern bool EnumWindows(Each f, IntPtr p);
    [DllImport("user32.dll")] static extern int GetWindowThreadProcessId(IntPtr h, out int pid);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
    [DllImport("user32.dll")] static extern int GetWindowTextLength(IntPtr h);
    public static List<IntPtr> Windows(int pid) { var r = new List<IntPtr>(); EnumWindows((h, p) => { int o; GetWindowThreadProcessId(h, out o); if (o == pid && IsWindowVisible(h) && GetWindowTextLength(h) > 0) r.Add(h); return true; }, IntPtr.Zero); return r; }
    public static string Move(IntPtr hwnd, int desktop) {
      var shell = (IServiceProvider10)Activator.CreateInstance(Type.GetTypeFromCLSID(new Guid("C2F03A33-21F5-47FA-B4BB-156362A2F239")));
      Guid s = new Guid("C5E0CDCA-7B6E-41B2-9FC4-D93975CC467B"), i = typeof(IManagerInternal).GUID, v = typeof(IViews).GUID, v2 = typeof(IViews).GUID;
      var m = (IManagerInternal)shell.QueryService(ref s, ref i); var views = (IViews)shell.QueryService(ref v, ref v2);
      IObjectArray a; int n; Marshal.ThrowExceptionForHR(m.GetDesktops(out a)); a.GetCount(out n);
      if (n < desktop) return "there are only " + n + " desktops: not moved";
      Guid d = new Guid("3F07F4BE-B107-441A-AF0F-39D82529072C"); object o; a.GetAt(desktop - 1, ref d, out o);
      IntPtr view; Marshal.ThrowExceptionForHR(views.GetViewForHwnd(hwnd, out view)); int can; Marshal.ThrowExceptionForHR(m.CanViewMoveDesktops(view, out can));
      if (can == 0) return "Windows does not let this window move";
      IntPtr target = Marshal.GetComInterfaceForObject(o, typeof(IUnk)); Marshal.ThrowExceptionForHR(m.MoveViewToDesktop(view, target));
      var pub = (IManager)Activator.CreateInstance(Type.GetTypeFromCLSID(new Guid("AA509086-5CA9-4C25-8F95-589D3C07B48A"))); Guid now; pub.GetWindowDesktopId(hwnd, out now); return "moved; it is on desktop " + now;
    }
    [ComImport, InterfaceType(ComInterfaceType.InterfaceIsIUnknown), Guid("3F07F4BE-B107-441A-AF0F-39D82529072C")] interface IUnk { }
  }
}
'@
$t = Get-Date; $w = @()
while (((Get-Date) - $t).TotalSeconds -lt $Wait) { $w = @([Desk.Mover]::Windows($Id)); if ($w.Count) { break }; Start-Sleep -Milliseconds 250 }
if (-not $w.Count) { "process $Id has no window yet: nothing moved"; exit 1 }
foreach ($h in $w) { "window ${h}: $([Desk.Mover]::Move($h, $Desktop))" }
