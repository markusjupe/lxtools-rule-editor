Summary: LXTools Rule Editor - Editor for F5 iRules - iApps LX package (editor UI + iControl LX worker)
Name: lxtools-rule-editor
Version: 1.1.0
Release: 1
BuildArch: noarch
Group: Development/Tools
License: MIT
Packager: Markus Jupe

%define IAPP_INSTALL_DIR /var/config/rest/iapps/%{name}
%define _binary_payload w9.gzdio
%define _source_payload w9.gzdio
%define __os_install_post %{nil}

%description
Browser-based editor for F5 iRules (TCL) with syntax checks, the iRule
event and command reference, examples and an optional AI assistant.
Installed as an iControl LX / Applications LX package on BIG-IP. Includes an
iControl LX worker at /mgmt/shared/lxtools-rule-editor for Applications LX
registration.

%prep
rm -rf %{_builddir}/%{name}-%{version}
mkdir -p %{_builddir}/%{name}-%{version}
cp -r %{main}/src/* %{_builddir}/%{name}-%{version}/

%install
rm -rf $RPM_BUILD_ROOT
mkdir -p $RPM_BUILD_ROOT%{IAPP_INSTALL_DIR}
cp -r %{_builddir}/%{name}-%{version}/* $RPM_BUILD_ROOT%{IAPP_INSTALL_DIR}/

%clean
rm -rf $RPM_BUILD_ROOT

%files
%defattr(-,restnoded,restnoded)
%{IAPP_INSTALL_DIR}
