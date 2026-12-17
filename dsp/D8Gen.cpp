// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/d8-render.cpp renders it without a host (see the README).
#include "D8Gen.h"
#include <cstring>
#include <cmath>
#include <algorithm>

static inline double gx_min(double a, double b) { return a < b ? a : (b < a ? b : a); }
static inline double gx_max(double a, double b) { return a > b ? a : (b > a ? b : a); }
static inline double gx_sign(double x) { return x > 0 ? 1.0 : x < 0 ? -1.0 : x; }
static inline double gx_clamp(double x, double a, double b) { return x < a ? a : x > b ? b : x; }
static inline double gx_mix(double a, double b, double t) { return a + (b - a) * t; }
static inline double gx_fract(double x) { return x - std::floor(x); }
static inline double gx_fixdenorm(double x) { return std::fabs(x) < 1e-30 ? 0.0 : x; }
static inline double gx_fixnan(double x) { return std::isfinite(x) ? x : 0.0; }
static inline double gx_peek(const GxBuf& b, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return 0.0;
  return b.data[(int) fc * b.len + (int) fi];
}
static inline void gx_poke(GxBuf& b, double v, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return;
  b.data[(int) fc * b.len + (int) fi] = v;
}
static inline double gx_dim(const GxBuf& b) { return b.data ? b.len : 0; }
static inline double gx_channels(const GxBuf& b) { return b.data ? b.ch : 0; }

static double f_pulseblep(double v_ph, double v_dt)
{
  double v_p2 = 0, v_r1 = 0, v_r2 = 0, v_xa = 0, v_xb = 0, v_xc = 0, v_xd = 0;
v_p2 = (v_ph + (0.5));
if ((((v_p2) >= ((1.0))) ? 1.0 : 0.0)) {
v_p2 = (v_p2 - (1.0));
}
v_r1 = (0.0);
v_r2 = (0.0);
v_xa = (v_ph / v_dt);
v_xb = (((v_ph - (1.0))) / v_dt);
v_xc = (v_p2 / v_dt);
v_xd = (((v_p2 - (1.0))) / v_dt);
if ((((v_ph) < (v_dt)) ? 1.0 : 0.0)) {
v_r1 = (((v_xa + v_xa) - (v_xa * v_xa)) - (1.0));
} else if ((((v_ph) > (((1.0) - v_dt))) ? 1.0 : 0.0)) {
v_r1 = ((((v_xb * v_xb) + v_xb) + v_xb) + (1.0));
}
if ((((v_p2) < (v_dt)) ? 1.0 : 0.0)) {
v_r2 = (((v_xc + v_xc) - (v_xc * v_xc)) - (1.0));
} else if ((((v_p2) > (((1.0) - v_dt))) ? 1.0 : 0.0)) {
v_r2 = ((((v_xd * v_xd) + v_xd) + v_xd) + (1.0));
}
return ((((((((((v_ph) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) + v_r1) - v_r2)) * (0.5));
return 0;
}

static double f_bendvca(double v_x, double v_ev)
{
  double v_b0 = 0;
v_b0 = gx_max((0.0), ((0.75) - ((0.5) * v_ev)));
return ((v_ev * ((std::tanh((((1.6) * v_x) + v_b0)) - std::tanh(v_b0)))) * (0.72));
return 0;
}

static double f_softlim(double v_x)
{
  double v_a0 = 0;
v_a0 = std::fabs(v_x);
return (((((v_a0) <= ((0.8))) ? 1.0 : 0.0)) ? (v_x) : ((((((((v_x) > ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) * (((0.8) + ((0.2) * std::tanh((((v_a0 - (0.8))) / (0.2)))))))));
return 0;
}

static const char* const kParamNames[179] = { "bdtu", "bdto", "bddc", "bdsn", "bddr", "bdgl", "bdgr", "bdsd", "bdsr", "sdtu", "sdto", "sddc", "sdsn", "sddr", "sdgl", "sdgr", "sdsd", "sdsr", "lttu", "ltto", "ltdc", "ltsn", "ltdr", "ltgl", "ltgr", "ltsd", "ltsr", "mttu", "mtto", "mtdc", "mtsn", "mtdr", "mtgl", "mtgr", "mtsd", "mtsr", "httu", "htto", "htdc", "htsn", "htdr", "htgl", "htgr", "htsd", "htsr", "lctu", "lcto", "lcdc", "lcsn", "lcdr", "lcgl", "lcgr", "lcsd", "lcsr", "mctu", "mcto", "mcdc", "mcsn", "mcdr", "mcgl", "mcgr", "mcsd", "mcsr", "hctu", "hcto", "hcdc", "hcsn", "hcdr", "hcgl", "hcgr", "hcsd", "hcsr", "rstu", "rsto", "rsdc", "rssn", "rsdr", "rsgl", "rsgr", "rssd", "rssr", "cltu", "clto", "cldc", "clsn", "cldr", "clgl", "clgr", "clsd", "clsr", "cptu", "cpto", "cpdc", "cpsn", "cpdr", "cpgl", "cpgr", "cpsd", "cpsr", "matu", "mato", "madc", "masn", "madr", "magl", "magr", "masd", "masr", "cbtu", "cbto", "cbdc", "cbsn", "cbdr", "cbgl", "cbgr", "cbsd", "cbsr", "cytu", "cyto", "cydc", "cysn", "cydr", "cygl", "cygr", "cysd", "cysr", "ohtu", "ohto", "ohdc", "ohsn", "ohdr", "ohgl", "ohgr", "ohsd", "ohsr", "chtu", "chto", "chdc", "chsn", "chdr", "chgl", "chgr", "chsd", "chsr", "mtune", "chkon", "vsens", "age", "sel", "scdiv", "seqon", "ssync", "bpm", "seqlen", "pbars", "swing", "accv", "flam", "tplay", "tpos", "tempo", "dlydiv", "dlyfb", "dlytone", "dlypp", "dlyret", "revsize", "revdamp", "revret", "drvon", "drv", "drvtone", "cmpon", "cmp", "cmprel", "lofon", "lofbits", "lofrate", "master" };
static const double kParamMin[179] = { -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 20.0, 1.0, 0.0, 0.0, 0.0, 0.005, 0.0, -INFINITY, 20.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0 };
static const double kParamMax[179] = { 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0, 4.0, 2.0, 2.0, 1.0, 1.0, 1.0, 1.0, 15.0, 2000.0, 1.0, 1.0, 300.0, 16.0, 2.0, 1.0, 1.0, 0.06, 1.0, INFINITY, 999.0, 7.0, 1.0, 1.0, 1.0, 2.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 4.0 };

D8Gen::D8Gen()
{
  s_flm.assign((size_t) 16 * 1, 0.0); b_flm.data = s_flm.data(); b_flm.len = 16; b_flm.ch = 1;
  s_dyl.assign((size_t) 192000 * 1, 0.0); b_dyl.data = s_dyl.data(); b_dyl.len = 192000; b_dyl.ch = 1;
  s_dyr.assign((size_t) 192000 * 1, 0.0); b_dyr.data = s_dyr.data(); b_dyr.len = 192000; b_dyr.ch = 1;
  s_rv0.assign((size_t) 8192 * 1, 0.0); b_rv0.data = s_rv0.data(); b_rv0.len = 8192; b_rv0.ch = 1;
  s_rv1.assign((size_t) 8192 * 1, 0.0); b_rv1.data = s_rv1.data(); b_rv1.len = 8192; b_rv1.ch = 1;
  s_rv2.assign((size_t) 8192 * 1, 0.0); b_rv2.data = s_rv2.data(); b_rv2.len = 8192; b_rv2.ch = 1;
  s_rv3.assign((size_t) 8192 * 1, 0.0); b_rv3.data = s_rv3.data(); b_rv3.len = 8192; b_rv3.ch = 1;
  s_apa.assign((size_t) 2048 * 1, 0.0); b_apa.data = s_apa.data(); b_apa.len = 2048; b_apa.ch = 1;
  s_apb.assign((size_t) 2048 * 1, 0.0); b_apb.data = s_apb.data(); b_apb.len = 2048; b_apb.ch = 1;
}

void D8Gen::reset(double fs)
{
  fs_ = fs; ns_ = 2463534242u;
  g_bdtu = 0.0;
  g_bdto = 0.3;
  g_bddc = 0.45;
  g_bdsn = 0.42;
  g_bddr = 0.0;
  g_bdgl = 0.707;
  g_bdgr = 0.707;
  g_bdsd = 0.0;
  g_bdsr = 0.0;
  g_sdtu = 0.0;
  g_sdto = 0.5;
  g_sddc = 0.45;
  g_sdsn = 0.5;
  g_sddr = 0.0;
  g_sdgl = 0.707;
  g_sdgr = 0.707;
  g_sdsd = 0.0;
  g_sdsr = 0.0;
  g_lttu = 0.0;
  g_ltto = 0.35;
  g_ltdc = 0.45;
  g_ltsn = 0.4;
  g_ltdr = 0.0;
  g_ltgl = 0.707;
  g_ltgr = 0.707;
  g_ltsd = 0.0;
  g_ltsr = 0.0;
  g_mttu = 0.0;
  g_mtto = 0.35;
  g_mtdc = 0.45;
  g_mtsn = 0.4;
  g_mtdr = 0.0;
  g_mtgl = 0.707;
  g_mtgr = 0.707;
  g_mtsd = 0.0;
  g_mtsr = 0.0;
  g_httu = 0.0;
  g_htto = 0.35;
  g_htdc = 0.45;
  g_htsn = 0.4;
  g_htdr = 0.0;
  g_htgl = 0.707;
  g_htgr = 0.707;
  g_htsd = 0.0;
  g_htsr = 0.0;
  g_lctu = 0.0;
  g_lcto = 0.3;
  g_lcdc = 0.4;
  g_lcsn = 0.35;
  g_lcdr = 0.0;
  g_lcgl = 0.707;
  g_lcgr = 0.707;
  g_lcsd = 0.0;
  g_lcsr = 0.0;
  g_mctu = 0.0;
  g_mcto = 0.3;
  g_mcdc = 0.4;
  g_mcsn = 0.35;
  g_mcdr = 0.0;
  g_mcgl = 0.707;
  g_mcgr = 0.707;
  g_mcsd = 0.0;
  g_mcsr = 0.0;
  g_hctu = 0.0;
  g_hcto = 0.3;
  g_hcdc = 0.4;
  g_hcsn = 0.35;
  g_hcdr = 0.0;
  g_hcgl = 0.707;
  g_hcgr = 0.707;
  g_hcsd = 0.0;
  g_hcsr = 0.0;
  g_rstu = 0.0;
  g_rsto = 0.5;
  g_rsdc = 0.4;
  g_rssn = 0.45;
  g_rsdr = 0.0;
  g_rsgl = 0.707;
  g_rsgr = 0.707;
  g_rssd = 0.0;
  g_rssr = 0.0;
  g_cltu = 0.0;
  g_clto = 0.2;
  g_cldc = 0.4;
  g_clsn = 0.2;
  g_cldr = 0.0;
  g_clgl = 0.707;
  g_clgr = 0.707;
  g_clsd = 0.0;
  g_clsr = 0.0;
  g_cptu = 0.0;
  g_cpto = 0.5;
  g_cpdc = 0.45;
  g_cpsn = 0.45;
  g_cpdr = 0.0;
  g_cpgl = 0.707;
  g_cpgr = 0.707;
  g_cpsd = 0.0;
  g_cpsr = 0.0;
  g_matu = 0.0;
  g_mato = 0.5;
  g_madc = 0.4;
  g_masn = 0.3;
  g_madr = 0.0;
  g_magl = 0.707;
  g_magr = 0.707;
  g_masd = 0.0;
  g_masr = 0.0;
  g_cbtu = 0.0;
  g_cbto = 0.4;
  g_cbdc = 0.45;
  g_cbsn = 0.4;
  g_cbdr = 0.0;
  g_cbgl = 0.707;
  g_cbgr = 0.707;
  g_cbsd = 0.0;
  g_cbsr = 0.0;
  g_cytu = 0.0;
  g_cyto = 0.5;
  g_cydc = 0.55;
  g_cysn = 0.45;
  g_cydr = 0.0;
  g_cygl = 0.707;
  g_cygr = 0.707;
  g_cysd = 0.0;
  g_cysr = 0.0;
  g_ohtu = 0.0;
  g_ohto = 0.5;
  g_ohdc = 0.42;
  g_ohsn = 0.35;
  g_ohdr = 0.0;
  g_ohgl = 0.707;
  g_ohgr = 0.707;
  g_ohsd = 0.0;
  g_ohsr = 0.0;
  g_chtu = 0.0;
  g_chto = 0.5;
  g_chdc = 0.4;
  g_chsn = 0.3;
  g_chdr = 0.0;
  g_chgl = 0.707;
  g_chgr = 0.707;
  g_chsd = 0.0;
  g_chsr = 0.0;
  g_mtune = 0.0;
  g_chkon = 1.0;
  g_vsens = 0.7;
  g_age = 0.25;
  g_sel = 0.0;
  g_scdiv = 120.0;
  g_seqon = 0.0;
  g_ssync = 1.0;
  g_bpm = 120.0;
  g_seqlen = 16.0;
  g_pbars = 0.0;
  g_swing = 0.0;
  g_accv = 0.5;
  g_flam = 0.022;
  g_tplay = 0.0;
  g_tpos = 0.0;
  g_tempo = 120.0;
  g_dlydiv = 4.0;
  g_dlyfb = 0.35;
  g_dlytone = 0.55;
  g_dlypp = 1.0;
  g_dlyret = 1.0;
  g_revsize = 0.35;
  g_revdamp = 0.5;
  g_revret = 1.0;
  g_drvon = 0.0;
  g_drv = 0.3;
  g_drvtone = 0.6;
  g_cmpon = 0.0;
  g_cmp = 0.4;
  g_cmprel = 0.4;
  g_lofon = 0.0;
  g_lofbits = 0.4;
  g_lofrate = 0.3;
  g_master = 1.0;
  g_bd_on = 0.0;
  g_bd_ltr = 0.0;
  g_bd_gl = 0.0;
  g_bd_gr = 0.0;
  g_bd_pk = 0.0;
  g_bd_dsg = 0.0;
  g_bd_w0 = 0.0;
  g_bd_bend = 0.0;
  g_bd_pe = 0.0;
  g_bd_pd = 0.0;
  g_bd_r = 0.0;
  g_bd_rea = 0.0;
  g_bd_ima = 0.0;
  g_bd_amp = 0.0;
  g_bd_ck = 0.0;
  g_bd_cd = 0.0;
  g_bd_clv = 0.0;
  g_bd_lpa = 0.0;
  g_bd_lp = 0.0;
  g_bd_dcb = 0.0;
  g_sd_on = 0.0;
  g_sd_ltr = 0.0;
  g_sd_gl = 0.0;
  g_sd_gr = 0.0;
  g_sd_pk = 0.0;
  g_sd_dsg = 0.0;
  g_sd_ca = 0.0;
  g_sd_sa = 0.0;
  g_sd_cb = 0.0;
  g_sd_sb = 0.0;
  g_sd_ra = 0.0;
  g_sd_rb = 0.0;
  g_sd_rea = 0.0;
  g_sd_ima = 0.0;
  g_sd_reb = 0.0;
  g_sd_imb = 0.0;
  g_sd_amp = 0.0;
  g_sd_ma = 0.0;
  g_sd_mb = 0.0;
  g_sd_ne = 0.0;
  g_sd_nd = 0.0;
  g_sd_nl = 0.0;
  g_sd_nn = 0.0;
  g_sd_hpa = 0.0;
  g_sd_lpa = 0.0;
  g_sd_hp1 = 0.0;
  g_sd_hp2 = 0.0;
  g_sd_lp = 0.0;
  g_sd_lq = 0.0;
  g_lt_on = 0.0;
  g_lt_ltr = 0.0;
  g_lt_gl = 0.0;
  g_lt_gr = 0.0;
  g_lt_pk = 0.0;
  g_lt_dsg = 0.0;
  g_lt_w0 = 0.0;
  g_lt_bend = 0.0;
  g_lt_pe = 0.0;
  g_lt_pd = 0.0;
  g_lt_r = 0.0;
  g_lt_rea = 0.0;
  g_lt_ima = 0.0;
  g_lt_amp = 0.0;
  g_lt_ne = 0.0;
  g_lt_nd = 0.0;
  g_lt_nl = 0.0;
  g_lt_sat = 0.0;
  g_lt_ck = 0.0;
  g_lt_cd = 0.0;
  g_lt_clv = 0.0;
  g_lt_nlp = 0.0;
  g_mt_on = 0.0;
  g_mt_ltr = 0.0;
  g_mt_gl = 0.0;
  g_mt_gr = 0.0;
  g_mt_pk = 0.0;
  g_mt_dsg = 0.0;
  g_mt_w0 = 0.0;
  g_mt_bend = 0.0;
  g_mt_pe = 0.0;
  g_mt_pd = 0.0;
  g_mt_r = 0.0;
  g_mt_rea = 0.0;
  g_mt_ima = 0.0;
  g_mt_amp = 0.0;
  g_mt_ne = 0.0;
  g_mt_nd = 0.0;
  g_mt_nl = 0.0;
  g_mt_sat = 0.0;
  g_mt_ck = 0.0;
  g_mt_cd = 0.0;
  g_mt_clv = 0.0;
  g_mt_nlp = 0.0;
  g_ht_on = 0.0;
  g_ht_ltr = 0.0;
  g_ht_gl = 0.0;
  g_ht_gr = 0.0;
  g_ht_pk = 0.0;
  g_ht_dsg = 0.0;
  g_ht_w0 = 0.0;
  g_ht_bend = 0.0;
  g_ht_pe = 0.0;
  g_ht_pd = 0.0;
  g_ht_r = 0.0;
  g_ht_rea = 0.0;
  g_ht_ima = 0.0;
  g_ht_amp = 0.0;
  g_ht_ne = 0.0;
  g_ht_nd = 0.0;
  g_ht_nl = 0.0;
  g_ht_sat = 0.0;
  g_ht_ck = 0.0;
  g_ht_cd = 0.0;
  g_ht_clv = 0.0;
  g_ht_nlp = 0.0;
  g_lc_on = 0.0;
  g_lc_ltr = 0.0;
  g_lc_gl = 0.0;
  g_lc_gr = 0.0;
  g_lc_pk = 0.0;
  g_lc_dsg = 0.0;
  g_lc_w0 = 0.0;
  g_lc_bend = 0.0;
  g_lc_pe = 0.0;
  g_lc_pd = 0.0;
  g_lc_r = 0.0;
  g_lc_rea = 0.0;
  g_lc_ima = 0.0;
  g_lc_amp = 0.0;
  g_lc_sat = 0.0;
  g_lc_ck = 0.0;
  g_lc_cd = 0.0;
  g_lc_clv = 0.0;
  g_mc_on = 0.0;
  g_mc_ltr = 0.0;
  g_mc_gl = 0.0;
  g_mc_gr = 0.0;
  g_mc_pk = 0.0;
  g_mc_dsg = 0.0;
  g_mc_w0 = 0.0;
  g_mc_bend = 0.0;
  g_mc_pe = 0.0;
  g_mc_pd = 0.0;
  g_mc_r = 0.0;
  g_mc_rea = 0.0;
  g_mc_ima = 0.0;
  g_mc_amp = 0.0;
  g_mc_sat = 0.0;
  g_mc_ck = 0.0;
  g_mc_cd = 0.0;
  g_mc_clv = 0.0;
  g_hc_on = 0.0;
  g_hc_ltr = 0.0;
  g_hc_gl = 0.0;
  g_hc_gr = 0.0;
  g_hc_pk = 0.0;
  g_hc_dsg = 0.0;
  g_hc_w0 = 0.0;
  g_hc_bend = 0.0;
  g_hc_pe = 0.0;
  g_hc_pd = 0.0;
  g_hc_r = 0.0;
  g_hc_rea = 0.0;
  g_hc_ima = 0.0;
  g_hc_amp = 0.0;
  g_hc_sat = 0.0;
  g_hc_ck = 0.0;
  g_hc_cd = 0.0;
  g_hc_clv = 0.0;
  g_rs_on = 0.0;
  g_rs_ltr = 0.0;
  g_rs_gl = 0.0;
  g_rs_gr = 0.0;
  g_rs_pk = 0.0;
  g_rs_dsg = 0.0;
  g_rs_ca = 0.0;
  g_rs_sa = 0.0;
  g_rs_cb = 0.0;
  g_rs_sb = 0.0;
  g_rs_ra = 0.0;
  g_rs_rb = 0.0;
  g_rs_rea = 0.0;
  g_rs_ima = 0.0;
  g_rs_reb = 0.0;
  g_rs_imb = 0.0;
  g_rs_amp = 0.0;
  g_rs_ma = 0.0;
  g_rs_mb = 0.0;
  g_rs_hpa = 0.0;
  g_rs_sat = 0.0;
  g_rs_hp1 = 0.0;
  g_cl_on = 0.0;
  g_cl_ltr = 0.0;
  g_cl_gl = 0.0;
  g_cl_gr = 0.0;
  g_cl_pk = 0.0;
  g_cl_dsg = 0.0;
  g_cl_ca = 0.0;
  g_cl_sa = 0.0;
  g_cl_cb = 0.0;
  g_cl_sb = 0.0;
  g_cl_ra = 0.0;
  g_cl_rb = 0.0;
  g_cl_rea = 0.0;
  g_cl_ima = 0.0;
  g_cl_reb = 0.0;
  g_cl_imb = 0.0;
  g_cl_amp = 0.0;
  g_cl_sat = 0.0;
  g_cp_on = 0.0;
  g_cp_ltr = 0.0;
  g_cp_gl = 0.0;
  g_cp_gr = 0.0;
  g_cp_pk = 0.0;
  g_cp_dsg = 0.0;
  g_cp_g = 0.0;
  g_cp_st = 0.0;
  g_cp_ct = 0.0;
  g_cp_ctl = 0.0;
  g_cp_bu = 0.0;
  g_cp_bd = 0.0;
  g_cp_amp = 0.0;
  g_cp_tl = 0.0;
  g_cp_td = 0.0;
  g_cp_hpa = 0.0;
  g_cp_f1 = 0.0;
  g_cp_f2 = 0.0;
  g_cp_hp1 = 0.0;
  g_ma_on = 0.0;
  g_ma_ltr = 0.0;
  g_ma_gl = 0.0;
  g_ma_gr = 0.0;
  g_ma_pk = 0.0;
  g_ma_dsg = 0.0;
  g_ma_g = 0.0;
  g_ma_lpa = 0.0;
  g_ma_at = 0.0;
  g_ma_aa = 0.0;
  g_ma_tg = 0.0;
  g_ma_hold = 0.0;
  g_ma_dd = 0.0;
  g_ma_amp = 0.0;
  g_ma_f1 = 0.0;
  g_ma_f2 = 0.0;
  g_ma_lp = 0.0;
  g_ma_lq = 0.0;
  g_cb_on = 0.0;
  g_cb_ltr = 0.0;
  g_cb_gl = 0.0;
  g_cb_gr = 0.0;
  g_cb_pk = 0.0;
  g_cb_dsg = 0.0;
  g_cb_ia = 0.0;
  g_cb_ib = 0.0;
  g_cb_g = 0.0;
  g_cb_ea = 0.0;
  g_cb_ed = 0.0;
  g_cb_eb = 0.0;
  g_cb_ee = 0.0;
  g_cb_amp = 0.0;
  g_cb_mx = 0.0;
  g_cb_hpa = 0.0;
  g_cb_pa = 0.0;
  g_cb_pb = 0.0;
  g_cb_f1 = 0.0;
  g_cb_f2 = 0.0;
  g_cb_hp1 = 0.0;
  g_cy_on = 0.0;
  g_cy_ltr = 0.0;
  g_cy_gl = 0.0;
  g_cy_gr = 0.0;
  g_cy_pk = 0.0;
  g_cy_dsg = 0.0;
  g_cy_gb = 0.0;
  g_cy_gc = 0.0;
  g_cy_gh = 0.0;
  g_cy_gx = 0.0;
  g_cy_e0 = 0.0;
  g_cy_e1 = 0.0;
  g_cy_e2 = 0.0;
  g_cy_d0 = 0.0;
  g_cy_d1 = 0.0;
  g_cy_d2 = 0.0;
  g_cy_amp = 0.0;
  g_cy_lo = 0.0;
  g_cy_hi = 0.0;
  g_cy_ck = 0.0;
  g_cy_f1 = 0.0;
  g_cy_f2 = 0.0;
  g_cy_m1 = 0.0;
  g_cy_m2 = 0.0;
  g_cy_a1 = 0.0;
  g_cy_a2 = 0.0;
  g_cy_h1 = 0.0;
  g_cy_h2 = 0.0;
  g_oh_on = 0.0;
  g_oh_ltr = 0.0;
  g_oh_gl = 0.0;
  g_oh_gr = 0.0;
  g_oh_pk = 0.0;
  g_oh_dsg = 0.0;
  g_oh_gb = 0.0;
  g_oh_gh = 0.0;
  g_oh_e0 = 0.0;
  g_oh_ed = 0.0;
  g_oh_amp = 0.0;
  g_oh_ck = 0.0;
  g_oh_cd = 0.0;
  g_oh_f1 = 0.0;
  g_oh_f2 = 0.0;
  g_oh_h1 = 0.0;
  g_oh_h2 = 0.0;
  g_ch_on = 0.0;
  g_ch_ltr = 0.0;
  g_ch_gl = 0.0;
  g_ch_gr = 0.0;
  g_ch_pk = 0.0;
  g_ch_dsg = 0.0;
  g_ch_gb = 0.0;
  g_ch_gh = 0.0;
  g_ch_e0 = 0.0;
  g_ch_ed = 0.0;
  g_ch_amp = 0.0;
  g_ch_ck = 0.0;
  g_ch_cd = 0.0;
  g_ch_f1 = 0.0;
  g_ch_f2 = 0.0;
  g_ch_h1 = 0.0;
  g_ch_h2 = 0.0;
  g_mph0 = 0.13;
  g_mph1 = 0.5;
  g_mph2 = 0.87;
  g_mph3 = 0.23999999999999977;
  g_mph4 = 0.6099999999999999;
  g_mph5 = 0.98;
  g_alive = 0.0;
  g_mcnt = 0.0;
  g_mz1 = 0.0;
  g_mz2 = 0.0;
  g_mz3 = 0.0;
  g_mz4 = 0.0;
  g_mz5 = 0.0;
  g_beat = 0.0;
  g_bint = 0.0;
  g_lastph = 0.0;
  g_lastpos = -1;
  g_freebeat = 0.0;
  g_curstep = -1;
  g_playing = 0.0;
  g_stepn = 0.0;
  g_scpos = 240.0;
  g_sccnt = 0.0;
  g_scmn = 0.0;
  g_scmx = 0.0;
  g_schits = 0.0;
  g_ol = 0.0;
  g_orr = 0.0;
  g_flmany = 0.0;
  g_dwi = 0.0;
  g_dtime = 24000.0;
  g_dlpl = 0.0;
  g_dlpr = 0.0;
  g_rwi = 0.0;
  g_awi = 0.0;
  g_rl0 = 0.0;
  g_rl1 = 0.0;
  g_rl2 = 0.0;
  g_rl3 = 0.0;
  g_drlp = 0.0;
  g_drrp = 0.0;
  g_ddcl = 0.0;
  g_ddcr = 0.0;
  g_cenv = 0.0;
  g_cgr = 1.0;
  g_lofc = 0.0;
  g_lofl = 0.0;
  g_lofr = 0.0;
  std::fill(s_flm.begin(), s_flm.end(), 0.0);
  std::fill(s_dyl.begin(), s_dyl.end(), 0.0);
  std::fill(s_dyr.begin(), s_dyr.end(), 0.0);
  std::fill(s_rv0.begin(), s_rv0.end(), 0.0);
  std::fill(s_rv1.begin(), s_rv1.end(), 0.0);
  std::fill(s_rv2.begin(), s_rv2.end(), 0.0);
  std::fill(s_rv3.begin(), s_rv3.end(), 0.0);
  std::fill(s_apa.begin(), s_apa.end(), 0.0);
  std::fill(s_apb.begin(), s_apb.end(), 0.0);
}

const char* D8Gen::paramName(int i) { return i >= 0 && i < kNumParams ? kParamNames[i] : nullptr; }
int D8Gen::paramIndex(const char* name) const { for (int i = 0; i < kNumParams; i++) if (!std::strcmp(name, kParamNames[i])) return i; return -1; }
void D8Gen::setIndex(int i, double v)
{
  if (i < 0 || i >= kNumParams) return;
  v = v < kParamMin[i] ? kParamMin[i] : v > kParamMax[i] ? kParamMax[i] : v;   // Math.min(max, Math.max(min, v))
  switch (i) { case 0: g_bdtu = v; break; case 1: g_bdto = v; break; case 2: g_bddc = v; break; case 3: g_bdsn = v; break; case 4: g_bddr = v; break; case 5: g_bdgl = v; break; case 6: g_bdgr = v; break; case 7: g_bdsd = v; break; case 8: g_bdsr = v; break; case 9: g_sdtu = v; break; case 10: g_sdto = v; break; case 11: g_sddc = v; break; case 12: g_sdsn = v; break; case 13: g_sddr = v; break; case 14: g_sdgl = v; break; case 15: g_sdgr = v; break; case 16: g_sdsd = v; break; case 17: g_sdsr = v; break; case 18: g_lttu = v; break; case 19: g_ltto = v; break; case 20: g_ltdc = v; break; case 21: g_ltsn = v; break; case 22: g_ltdr = v; break; case 23: g_ltgl = v; break; case 24: g_ltgr = v; break; case 25: g_ltsd = v; break; case 26: g_ltsr = v; break; case 27: g_mttu = v; break; case 28: g_mtto = v; break; case 29: g_mtdc = v; break; case 30: g_mtsn = v; break; case 31: g_mtdr = v; break; case 32: g_mtgl = v; break; case 33: g_mtgr = v; break; case 34: g_mtsd = v; break; case 35: g_mtsr = v; break; case 36: g_httu = v; break; case 37: g_htto = v; break; case 38: g_htdc = v; break; case 39: g_htsn = v; break; case 40: g_htdr = v; break; case 41: g_htgl = v; break; case 42: g_htgr = v; break; case 43: g_htsd = v; break; case 44: g_htsr = v; break; case 45: g_lctu = v; break; case 46: g_lcto = v; break; case 47: g_lcdc = v; break; case 48: g_lcsn = v; break; case 49: g_lcdr = v; break; case 50: g_lcgl = v; break; case 51: g_lcgr = v; break; case 52: g_lcsd = v; break; case 53: g_lcsr = v; break; case 54: g_mctu = v; break; case 55: g_mcto = v; break; case 56: g_mcdc = v; break; case 57: g_mcsn = v; break; case 58: g_mcdr = v; break; case 59: g_mcgl = v; break; case 60: g_mcgr = v; break; case 61: g_mcsd = v; break; case 62: g_mcsr = v; break; case 63: g_hctu = v; break; case 64: g_hcto = v; break; case 65: g_hcdc = v; break; case 66: g_hcsn = v; break; case 67: g_hcdr = v; break; case 68: g_hcgl = v; break; case 69: g_hcgr = v; break; case 70: g_hcsd = v; break; case 71: g_hcsr = v; break; case 72: g_rstu = v; break; case 73: g_rsto = v; break; case 74: g_rsdc = v; break; case 75: g_rssn = v; break; case 76: g_rsdr = v; break; case 77: g_rsgl = v; break; case 78: g_rsgr = v; break; case 79: g_rssd = v; break; case 80: g_rssr = v; break; case 81: g_cltu = v; break; case 82: g_clto = v; break; case 83: g_cldc = v; break; case 84: g_clsn = v; break; case 85: g_cldr = v; break; case 86: g_clgl = v; break; case 87: g_clgr = v; break; case 88: g_clsd = v; break; case 89: g_clsr = v; break; case 90: g_cptu = v; break; case 91: g_cpto = v; break; case 92: g_cpdc = v; break; case 93: g_cpsn = v; break; case 94: g_cpdr = v; break; case 95: g_cpgl = v; break; case 96: g_cpgr = v; break; case 97: g_cpsd = v; break; case 98: g_cpsr = v; break; case 99: g_matu = v; break; case 100: g_mato = v; break; case 101: g_madc = v; break; case 102: g_masn = v; break; case 103: g_madr = v; break; case 104: g_magl = v; break; case 105: g_magr = v; break; case 106: g_masd = v; break; case 107: g_masr = v; break; case 108: g_cbtu = v; break; case 109: g_cbto = v; break; case 110: g_cbdc = v; break; case 111: g_cbsn = v; break; case 112: g_cbdr = v; break; case 113: g_cbgl = v; break; case 114: g_cbgr = v; break; case 115: g_cbsd = v; break; case 116: g_cbsr = v; break; case 117: g_cytu = v; break; case 118: g_cyto = v; break; case 119: g_cydc = v; break; case 120: g_cysn = v; break; case 121: g_cydr = v; break; case 122: g_cygl = v; break; case 123: g_cygr = v; break; case 124: g_cysd = v; break; case 125: g_cysr = v; break; case 126: g_ohtu = v; break; case 127: g_ohto = v; break; case 128: g_ohdc = v; break; case 129: g_ohsn = v; break; case 130: g_ohdr = v; break; case 131: g_ohgl = v; break; case 132: g_ohgr = v; break; case 133: g_ohsd = v; break; case 134: g_ohsr = v; break; case 135: g_chtu = v; break; case 136: g_chto = v; break; case 137: g_chdc = v; break; case 138: g_chsn = v; break; case 139: g_chdr = v; break; case 140: g_chgl = v; break; case 141: g_chgr = v; break; case 142: g_chsd = v; break; case 143: g_chsr = v; break; case 144: g_mtune = v; break; case 145: g_chkon = v; break; case 146: g_vsens = v; break; case 147: g_age = v; break; case 148: g_sel = v; break; case 149: g_scdiv = v; break; case 150: g_seqon = v; break; case 151: g_ssync = v; break; case 152: g_bpm = v; break; case 153: g_seqlen = v; break; case 154: g_pbars = v; break; case 155: g_swing = v; break; case 156: g_accv = v; break; case 157: g_flam = v; break; case 158: g_tplay = v; break; case 159: g_tpos = v; break; case 160: g_tempo = v; break; case 161: g_dlydiv = v; break; case 162: g_dlyfb = v; break; case 163: g_dlytone = v; break; case 164: g_dlypp = v; break; case 165: g_dlyret = v; break; case 166: g_revsize = v; break; case 167: g_revdamp = v; break; case 168: g_revret = v; break; case 169: g_drvon = v; break; case 170: g_drv = v; break; case 171: g_drvtone = v; break; case 172: g_cmpon = v; break; case 173: g_cmp = v; break; case 174: g_cmprel = v; break; case 175: g_lofon = v; break; case 176: g_lofbits = v; break; case 177: g_lofrate = v; break; case 178: g_master = v; break; default: break; }
}
double D8Gen::getIndex(int i) const { switch (i) { case 0: return g_bdtu; case 1: return g_bdto; case 2: return g_bddc; case 3: return g_bdsn; case 4: return g_bddr; case 5: return g_bdgl; case 6: return g_bdgr; case 7: return g_bdsd; case 8: return g_bdsr; case 9: return g_sdtu; case 10: return g_sdto; case 11: return g_sddc; case 12: return g_sdsn; case 13: return g_sddr; case 14: return g_sdgl; case 15: return g_sdgr; case 16: return g_sdsd; case 17: return g_sdsr; case 18: return g_lttu; case 19: return g_ltto; case 20: return g_ltdc; case 21: return g_ltsn; case 22: return g_ltdr; case 23: return g_ltgl; case 24: return g_ltgr; case 25: return g_ltsd; case 26: return g_ltsr; case 27: return g_mttu; case 28: return g_mtto; case 29: return g_mtdc; case 30: return g_mtsn; case 31: return g_mtdr; case 32: return g_mtgl; case 33: return g_mtgr; case 34: return g_mtsd; case 35: return g_mtsr; case 36: return g_httu; case 37: return g_htto; case 38: return g_htdc; case 39: return g_htsn; case 40: return g_htdr; case 41: return g_htgl; case 42: return g_htgr; case 43: return g_htsd; case 44: return g_htsr; case 45: return g_lctu; case 46: return g_lcto; case 47: return g_lcdc; case 48: return g_lcsn; case 49: return g_lcdr; case 50: return g_lcgl; case 51: return g_lcgr; case 52: return g_lcsd; case 53: return g_lcsr; case 54: return g_mctu; case 55: return g_mcto; case 56: return g_mcdc; case 57: return g_mcsn; case 58: return g_mcdr; case 59: return g_mcgl; case 60: return g_mcgr; case 61: return g_mcsd; case 62: return g_mcsr; case 63: return g_hctu; case 64: return g_hcto; case 65: return g_hcdc; case 66: return g_hcsn; case 67: return g_hcdr; case 68: return g_hcgl; case 69: return g_hcgr; case 70: return g_hcsd; case 71: return g_hcsr; case 72: return g_rstu; case 73: return g_rsto; case 74: return g_rsdc; case 75: return g_rssn; case 76: return g_rsdr; case 77: return g_rsgl; case 78: return g_rsgr; case 79: return g_rssd; case 80: return g_rssr; case 81: return g_cltu; case 82: return g_clto; case 83: return g_cldc; case 84: return g_clsn; case 85: return g_cldr; case 86: return g_clgl; case 87: return g_clgr; case 88: return g_clsd; case 89: return g_clsr; case 90: return g_cptu; case 91: return g_cpto; case 92: return g_cpdc; case 93: return g_cpsn; case 94: return g_cpdr; case 95: return g_cpgl; case 96: return g_cpgr; case 97: return g_cpsd; case 98: return g_cpsr; case 99: return g_matu; case 100: return g_mato; case 101: return g_madc; case 102: return g_masn; case 103: return g_madr; case 104: return g_magl; case 105: return g_magr; case 106: return g_masd; case 107: return g_masr; case 108: return g_cbtu; case 109: return g_cbto; case 110: return g_cbdc; case 111: return g_cbsn; case 112: return g_cbdr; case 113: return g_cbgl; case 114: return g_cbgr; case 115: return g_cbsd; case 116: return g_cbsr; case 117: return g_cytu; case 118: return g_cyto; case 119: return g_cydc; case 120: return g_cysn; case 121: return g_cydr; case 122: return g_cygl; case 123: return g_cygr; case 124: return g_cysd; case 125: return g_cysr; case 126: return g_ohtu; case 127: return g_ohto; case 128: return g_ohdc; case 129: return g_ohsn; case 130: return g_ohdr; case 131: return g_ohgl; case 132: return g_ohgr; case 133: return g_ohsd; case 134: return g_ohsr; case 135: return g_chtu; case 136: return g_chto; case 137: return g_chdc; case 138: return g_chsn; case 139: return g_chdr; case 140: return g_chgl; case 141: return g_chgr; case 142: return g_chsd; case 143: return g_chsr; case 144: return g_mtune; case 145: return g_chkon; case 146: return g_vsens; case 147: return g_age; case 148: return g_sel; case 149: return g_scdiv; case 150: return g_seqon; case 151: return g_ssync; case 152: return g_bpm; case 153: return g_seqlen; case 154: return g_pbars; case 155: return g_swing; case 156: return g_accv; case 157: return g_flam; case 158: return g_tplay; case 159: return g_tpos; case 160: return g_tempo; case 161: return g_dlydiv; case 162: return g_dlyfb; case 163: return g_dlytone; case 164: return g_dlypp; case 165: return g_dlyret; case 166: return g_revsize; case 167: return g_revdamp; case 168: return g_revret; case 169: return g_drvon; case 170: return g_drv; case 171: return g_drvtone; case 172: return g_cmpon; case 173: return g_cmp; case 174: return g_cmprel; case 175: return g_lofon; case 176: return g_lofbits; case 177: return g_lofrate; case 178: return g_master; default: return 0; } }
bool D8Gen::set(const char* name, double v) { const int i = paramIndex(name); if (i < 0) return false; setIndex(i, v); return true; }
bool D8Gen::bind(const char* name, double* data, int len, int ch)
{
  if (!std::strcmp(name, "meter")) { b_meter.data = data; b_meter.len = len; b_meter.ch = ch; return true; }
  if (!std::strcmp(name, "vtab")) { b_vtab.data = data; b_vtab.len = len; b_vtab.ch = ch; return true; }
  if (!std::strcmp(name, "pat")) { b_pat.data = data; b_pat.len = len; b_pat.ch = ch; return true; }
  return false;
}
GxBuf* D8Gen::data(const char* name)
{
  if (!std::strcmp(name, "flm")) return &b_flm;
  if (!std::strcmp(name, "dyl")) return &b_dyl;
  if (!std::strcmp(name, "dyr")) return &b_dyr;
  if (!std::strcmp(name, "rv0")) return &b_rv0;
  if (!std::strcmp(name, "rv1")) return &b_rv1;
  if (!std::strcmp(name, "rv2")) return &b_rv2;
  if (!std::strcmp(name, "rv3")) return &b_rv3;
  if (!std::strcmp(name, "apa")) return &b_apa;
  if (!std::strcmp(name, "apb")) return &b_apb;
  return nullptr;
}

void D8Gen::tick(const double* in_, double* out_)
{
  for (int k = 0; k < kNumOut; k++) out_[k] = 0;
  double v_fs = 0, v_pkd = 0, v_gsm = 0, v_p_beat = 0, v_p_bint = 0, v_p_lastph = 0, v_p_lastpos = 0, v_p_free = 0, v_p_cur = 0, v_p_playing = 0, v_p_sn = 0, v_p_flm = 0, v_run0 = 0, v_bph = 0, v_qb = 0, v_sqi = 0, v_fq = 0, v_dly = 0, v_idx = 0, v_adv = 0, v_nst = 0, v_nbar = 0, v_tot = 0, v_st0 = 0, v_bar0 = 0, v_col0 = 0, v_ki = 0, v_vb0 = 0, v_tr0 = 0, v_vl0 = 0, v_vout = 0, v_fi = 0, v_fc0 = 0, v_fr0 = 0, v_fv0 = 0, v_nz0 = 0, v_nz1 = 0, v_mt = 0, v_chk_o = 0, v_chk_cf = 0, v_metal = 0, v_msum = 0, v_mfi = 0, v_mtn = 0, v_mp0 = 0, v_mi0 = 0, v_mp1 = 0, v_mi1 = 0, v_mp2 = 0, v_mi2 = 0, v_mp3 = 0, v_mi3 = 0, v_mp4 = 0, v_mi4 = 0, v_mp5 = 0, v_mi5 = 0, v_mz1v = 0, v_mz2v = 0, v_mz3v = 0, v_mz4v = 0, v_mz5v = 0, v_ms0 = 0, v_ms1 = 0, v_vtcy = 0, v_vtoh = 0, v_vtch = 0, v_mixl = 0, v_mixr = 0, v_sdin = 0, v_srin = 0, v_sc_x = 0, v_sc_hit = 0, v_p_ch_on = 0, v_p_ch_ltr = 0, v_p_ch_gl = 0, v_p_ch_gr = 0, v_p_ch_pk = 0, v_p_ch_dsg = 0, v_p_ch_gb = 0, v_p_ch_gh = 0, v_p_ch_e0 = 0, v_p_ch_ed = 0, v_p_ch_amp = 0, v_p_ch_ck = 0, v_p_ch_cd = 0, v_p_ch_f1 = 0, v_p_ch_f2 = 0, v_p_ch_h1 = 0, v_p_ch_h2 = 0, v_t_ch_y = 0, v_t_ch_vv = 0, v_t_ch_vc = 0, v_t_ch_v = 0, v_t_ch_z1 = 0, v_t_ch_z2 = 0, v_t_ch_t0 = 0, v_t_ch_fh = 0, v_t_ch_fb = 0, v_t_ch_fl = 0, v_t_ch_env = 0, v_t_ch_u = 0, v_t_ch_hh = 0, v_t_ch_hb = 0, v_t_ch_hl = 0, v_p_oh_on = 0, v_p_oh_ltr = 0, v_p_oh_gl = 0, v_p_oh_gr = 0, v_p_oh_pk = 0, v_p_oh_dsg = 0, v_p_oh_gb = 0, v_p_oh_gh = 0, v_p_oh_e0 = 0, v_p_oh_ed = 0, v_p_oh_amp = 0, v_p_oh_ck = 0, v_p_oh_cd = 0, v_p_oh_f1 = 0, v_p_oh_f2 = 0, v_p_oh_h1 = 0, v_p_oh_h2 = 0, v_t_oh_y = 0, v_t_oh_vv = 0, v_t_oh_vc = 0, v_t_oh_v = 0, v_t_oh_z1 = 0, v_t_oh_z2 = 0, v_t_oh_t0 = 0, v_t_oh_fh = 0, v_t_oh_fb = 0, v_t_oh_fl = 0, v_t_oh_env = 0, v_t_oh_u = 0, v_t_oh_hh = 0, v_t_oh_hb = 0, v_t_oh_hl = 0, v_p_cy_on = 0, v_p_cy_ltr = 0, v_p_cy_gl = 0, v_p_cy_gr = 0, v_p_cy_pk = 0, v_p_cy_dsg = 0, v_p_cy_gb = 0, v_p_cy_gc = 0, v_p_cy_gh = 0, v_p_cy_gx = 0, v_p_cy_e0 = 0, v_p_cy_e1 = 0, v_p_cy_e2 = 0, v_p_cy_d0 = 0, v_p_cy_d1 = 0, v_p_cy_d2 = 0, v_p_cy_amp = 0, v_p_cy_lo = 0, v_p_cy_hi = 0, v_p_cy_ck = 0, v_p_cy_f1 = 0, v_p_cy_f2 = 0, v_p_cy_m1 = 0, v_p_cy_m2 = 0, v_p_cy_a1 = 0, v_p_cy_a2 = 0, v_p_cy_h1 = 0, v_p_cy_h2 = 0, v_t_cy_y = 0, v_t_cy_vv = 0, v_t_cy_vc = 0, v_t_cy_v = 0, v_t_cy_z1 = 0, v_t_cy_z2 = 0, v_t_cy_t0 = 0, v_t_cy_fh = 0, v_t_cy_fb = 0, v_t_cy_fl = 0, v_t_cy_mh = 0, v_t_cy_mb = 0, v_t_cy_ml = 0, v_t_cy_tick = 0, v_t_cy_body = 0, v_t_cy_tail = 0, v_t_cy_ah = 0, v_t_cy_ab = 0, v_t_cy_al = 0, v_t_cy_hh = 0, v_t_cy_hb = 0, v_t_cy_hl = 0, v_p_cb_on = 0, v_p_cb_ltr = 0, v_p_cb_gl = 0, v_p_cb_gr = 0, v_p_cb_pk = 0, v_p_cb_dsg = 0, v_p_cb_ia = 0, v_p_cb_ib = 0, v_p_cb_g = 0, v_p_cb_ea = 0, v_p_cb_ed = 0, v_p_cb_eb = 0, v_p_cb_ee = 0, v_p_cb_amp = 0, v_p_cb_mx = 0, v_p_cb_hpa = 0, v_p_cb_pa = 0, v_p_cb_pb = 0, v_p_cb_f1 = 0, v_p_cb_f2 = 0, v_p_cb_hp1 = 0, v_t_cb_y = 0, v_t_cb_vv = 0, v_t_cb_vc = 0, v_t_cb_v = 0, v_t_cb_z1 = 0, v_t_cb_z2 = 0, v_t_cb_t0 = 0, v_t_cb_sq = 0, v_t_cb_env = 0, v_t_cb_fh = 0, v_t_cb_fb = 0, v_t_cb_fl = 0, v_t_cb_u = 0, v_p_ma_on = 0, v_p_ma_ltr = 0, v_p_ma_gl = 0, v_p_ma_gr = 0, v_p_ma_pk = 0, v_p_ma_dsg = 0, v_p_ma_g = 0, v_p_ma_lpa = 0, v_p_ma_at = 0, v_p_ma_aa = 0, v_p_ma_tg = 0, v_p_ma_hold = 0, v_p_ma_dd = 0, v_p_ma_amp = 0, v_p_ma_f1 = 0, v_p_ma_f2 = 0, v_p_ma_lp = 0, v_p_ma_lq = 0, v_t_ma_y = 0, v_t_ma_vv = 0, v_t_ma_vc = 0, v_t_ma_v = 0, v_t_ma_z1 = 0, v_t_ma_z2 = 0, v_t_ma_t0 = 0, v_t_ma_fh = 0, v_t_ma_fb = 0, v_t_ma_fl = 0, v_p_cp_on = 0, v_p_cp_ltr = 0, v_p_cp_gl = 0, v_p_cp_gr = 0, v_p_cp_pk = 0, v_p_cp_dsg = 0, v_p_cp_g = 0, v_p_cp_st = 0, v_p_cp_ct = 0, v_p_cp_ctl = 0, v_p_cp_bu = 0, v_p_cp_bd = 0, v_p_cp_amp = 0, v_p_cp_tl = 0, v_p_cp_td = 0, v_p_cp_hpa = 0, v_p_cp_f1 = 0, v_p_cp_f2 = 0, v_p_cp_hp1 = 0, v_t_cp_y = 0, v_t_cp_vv = 0, v_t_cp_vc = 0, v_t_cp_v = 0, v_t_cp_z1 = 0, v_t_cp_z2 = 0, v_t_cp_t0 = 0, v_t_cp_env = 0, v_t_cp_n = 0, v_t_cp_fh = 0, v_t_cp_fb = 0, v_t_cp_fl = 0, v_p_cl_on = 0, v_p_cl_ltr = 0, v_p_cl_gl = 0, v_p_cl_gr = 0, v_p_cl_pk = 0, v_p_cl_dsg = 0, v_p_cl_ca = 0, v_p_cl_sa = 0, v_p_cl_cb = 0, v_p_cl_sb = 0, v_p_cl_ra = 0, v_p_cl_rb = 0, v_p_cl_rea = 0, v_p_cl_ima = 0, v_p_cl_reb = 0, v_p_cl_imb = 0, v_p_cl_amp = 0, v_p_cl_sat = 0, v_t_cl_y = 0, v_t_cl_vv = 0, v_t_cl_vc = 0, v_t_cl_v = 0, v_t_cl_z1 = 0, v_t_cl_z2 = 0, v_t_cl_t0 = 0, v_t_cl_aa = 0, v_t_cl_ba = 0, v_t_cl_ab = 0, v_t_cl_bb = 0, v_p_rs_on = 0, v_p_rs_ltr = 0, v_p_rs_gl = 0, v_p_rs_gr = 0, v_p_rs_pk = 0, v_p_rs_dsg = 0, v_p_rs_ca = 0, v_p_rs_sa = 0, v_p_rs_cb = 0, v_p_rs_sb = 0, v_p_rs_ra = 0, v_p_rs_rb = 0, v_p_rs_rea = 0, v_p_rs_ima = 0, v_p_rs_reb = 0, v_p_rs_imb = 0, v_p_rs_amp = 0, v_p_rs_ma = 0, v_p_rs_mb = 0, v_p_rs_hpa = 0, v_p_rs_sat = 0, v_p_rs_hp1 = 0, v_t_rs_y = 0, v_t_rs_vv = 0, v_t_rs_vc = 0, v_t_rs_v = 0, v_t_rs_z1 = 0, v_t_rs_z2 = 0, v_t_rs_t0 = 0, v_t_rs_aa = 0, v_t_rs_ba = 0, v_t_rs_ab = 0, v_t_rs_bb = 0, v_t_rs_u = 0, v_p_hc_on = 0, v_p_hc_ltr = 0, v_p_hc_gl = 0, v_p_hc_gr = 0, v_p_hc_pk = 0, v_p_hc_dsg = 0, v_p_hc_w0 = 0, v_p_hc_bend = 0, v_p_hc_pe = 0, v_p_hc_pd = 0, v_p_hc_r = 0, v_p_hc_rea = 0, v_p_hc_ima = 0, v_p_hc_amp = 0, v_p_hc_sat = 0, v_p_hc_ck = 0, v_p_hc_cd = 0, v_p_hc_clv = 0, v_t_hc_y = 0, v_t_hc_vv = 0, v_t_hc_vc = 0, v_t_hc_v = 0, v_t_hc_z1 = 0, v_t_hc_z2 = 0, v_t_hc_t0 = 0, v_t_hc_wa = 0, v_t_hc_ca = 0, v_t_hc_sa = 0, v_t_hc_aa = 0, v_t_hc_ba = 0, v_t_hc_ck = 0, v_p_mc_on = 0, v_p_mc_ltr = 0, v_p_mc_gl = 0, v_p_mc_gr = 0, v_p_mc_pk = 0, v_p_mc_dsg = 0, v_p_mc_w0 = 0, v_p_mc_bend = 0, v_p_mc_pe = 0, v_p_mc_pd = 0, v_p_mc_r = 0, v_p_mc_rea = 0, v_p_mc_ima = 0, v_p_mc_amp = 0, v_p_mc_sat = 0, v_p_mc_ck = 0, v_p_mc_cd = 0, v_p_mc_clv = 0, v_t_mc_y = 0, v_t_mc_vv = 0, v_t_mc_vc = 0, v_t_mc_v = 0, v_t_mc_z1 = 0, v_t_mc_z2 = 0, v_t_mc_t0 = 0, v_t_mc_wa = 0, v_t_mc_ca = 0, v_t_mc_sa = 0, v_t_mc_aa = 0, v_t_mc_ba = 0, v_t_mc_ck = 0, v_p_lc_on = 0, v_p_lc_ltr = 0, v_p_lc_gl = 0, v_p_lc_gr = 0, v_p_lc_pk = 0, v_p_lc_dsg = 0, v_p_lc_w0 = 0, v_p_lc_bend = 0, v_p_lc_pe = 0, v_p_lc_pd = 0, v_p_lc_r = 0, v_p_lc_rea = 0, v_p_lc_ima = 0, v_p_lc_amp = 0, v_p_lc_sat = 0, v_p_lc_ck = 0, v_p_lc_cd = 0, v_p_lc_clv = 0, v_t_lc_y = 0, v_t_lc_vv = 0, v_t_lc_vc = 0, v_t_lc_v = 0, v_t_lc_z1 = 0, v_t_lc_z2 = 0, v_t_lc_t0 = 0, v_t_lc_wa = 0, v_t_lc_ca = 0, v_t_lc_sa = 0, v_t_lc_aa = 0, v_t_lc_ba = 0, v_t_lc_ck = 0, v_p_ht_on = 0, v_p_ht_ltr = 0, v_p_ht_gl = 0, v_p_ht_gr = 0, v_p_ht_pk = 0, v_p_ht_dsg = 0, v_p_ht_w0 = 0, v_p_ht_bend = 0, v_p_ht_pe = 0, v_p_ht_pd = 0, v_p_ht_r = 0, v_p_ht_rea = 0, v_p_ht_ima = 0, v_p_ht_amp = 0, v_p_ht_ne = 0, v_p_ht_nd = 0, v_p_ht_nl = 0, v_p_ht_sat = 0, v_p_ht_ck = 0, v_p_ht_cd = 0, v_p_ht_clv = 0, v_p_ht_nlp = 0, v_t_ht_y = 0, v_t_ht_vv = 0, v_t_ht_vc = 0, v_t_ht_v = 0, v_t_ht_z1 = 0, v_t_ht_z2 = 0, v_t_ht_t0 = 0, v_t_ht_wa = 0, v_t_ht_ca = 0, v_t_ht_sa = 0, v_t_ht_aa = 0, v_t_ht_ba = 0, v_t_ht_n = 0, v_t_ht_ck = 0, v_p_mt_on = 0, v_p_mt_ltr = 0, v_p_mt_gl = 0, v_p_mt_gr = 0, v_p_mt_pk = 0, v_p_mt_dsg = 0, v_p_mt_w0 = 0, v_p_mt_bend = 0, v_p_mt_pe = 0, v_p_mt_pd = 0, v_p_mt_r = 0, v_p_mt_rea = 0, v_p_mt_ima = 0, v_p_mt_amp = 0, v_p_mt_ne = 0, v_p_mt_nd = 0, v_p_mt_nl = 0, v_p_mt_sat = 0, v_p_mt_ck = 0, v_p_mt_cd = 0, v_p_mt_clv = 0, v_p_mt_nlp = 0, v_t_mt_y = 0, v_t_mt_vv = 0, v_t_mt_vc = 0, v_t_mt_v = 0, v_t_mt_z1 = 0, v_t_mt_z2 = 0, v_t_mt_t0 = 0, v_t_mt_wa = 0, v_t_mt_ca = 0, v_t_mt_sa = 0, v_t_mt_aa = 0, v_t_mt_ba = 0, v_t_mt_n = 0, v_t_mt_ck = 0, v_p_lt_on = 0, v_p_lt_ltr = 0, v_p_lt_gl = 0, v_p_lt_gr = 0, v_p_lt_pk = 0, v_p_lt_dsg = 0, v_p_lt_w0 = 0, v_p_lt_bend = 0, v_p_lt_pe = 0, v_p_lt_pd = 0, v_p_lt_r = 0, v_p_lt_rea = 0, v_p_lt_ima = 0, v_p_lt_amp = 0, v_p_lt_ne = 0, v_p_lt_nd = 0, v_p_lt_nl = 0, v_p_lt_sat = 0, v_p_lt_ck = 0, v_p_lt_cd = 0, v_p_lt_clv = 0, v_p_lt_nlp = 0, v_t_lt_y = 0, v_t_lt_vv = 0, v_t_lt_vc = 0, v_t_lt_v = 0, v_t_lt_z1 = 0, v_t_lt_z2 = 0, v_t_lt_t0 = 0, v_t_lt_wa = 0, v_t_lt_ca = 0, v_t_lt_sa = 0, v_t_lt_aa = 0, v_t_lt_ba = 0, v_t_lt_n = 0, v_t_lt_ck = 0, v_p_sd_on = 0, v_p_sd_ltr = 0, v_p_sd_gl = 0, v_p_sd_gr = 0, v_p_sd_pk = 0, v_p_sd_dsg = 0, v_p_sd_ca = 0, v_p_sd_sa = 0, v_p_sd_cb = 0, v_p_sd_sb = 0, v_p_sd_ra = 0, v_p_sd_rb = 0, v_p_sd_rea = 0, v_p_sd_ima = 0, v_p_sd_reb = 0, v_p_sd_imb = 0, v_p_sd_amp = 0, v_p_sd_ma = 0, v_p_sd_mb = 0, v_p_sd_ne = 0, v_p_sd_nd = 0, v_p_sd_nl = 0, v_p_sd_nn = 0, v_p_sd_hpa = 0, v_p_sd_lpa = 0, v_p_sd_hp1 = 0, v_p_sd_hp2 = 0, v_p_sd_lp = 0, v_p_sd_lq = 0, v_t_sd_y = 0, v_t_sd_vv = 0, v_t_sd_vc = 0, v_t_sd_v = 0, v_t_sd_z1 = 0, v_t_sd_z2 = 0, v_t_sd_t0 = 0, v_t_sd_aa = 0, v_t_sd_ba = 0, v_t_sd_ab = 0, v_t_sd_bb = 0, v_t_sd_body = 0, v_t_sd_n = 0, v_p_bd_on = 0, v_p_bd_ltr = 0, v_p_bd_gl = 0, v_p_bd_gr = 0, v_p_bd_pk = 0, v_p_bd_dsg = 0, v_p_bd_w0 = 0, v_p_bd_bend = 0, v_p_bd_pe = 0, v_p_bd_pd = 0, v_p_bd_r = 0, v_p_bd_rea = 0, v_p_bd_ima = 0, v_p_bd_amp = 0, v_p_bd_ck = 0, v_p_bd_cd = 0, v_p_bd_clv = 0, v_p_bd_lpa = 0, v_p_bd_lp = 0, v_p_bd_dcb = 0, v_t_bd_y = 0, v_t_bd_vv = 0, v_t_bd_vc = 0, v_t_bd_v = 0, v_t_bd_z1 = 0, v_t_bd_z2 = 0, v_t_bd_t0 = 0, v_t_bd_wa = 0, v_t_bd_ca = 0, v_t_bd_sa = 0, v_t_bd_aa = 0, v_t_bd_ba = 0, v_t_bd_ck = 0, v_t_bd_u = 0, v_p_scp = 0, v_p_scc = 0, v_p_scn = 0, v_p_scx = 0, v_p_hits = 0, v_x_dwi = 0, v_x_dtime = 0, v_x_dlpl = 0, v_x_dlpr = 0, v_x_rwi = 0, v_x_awi = 0, v_x_rl0 = 0, v_x_rl1 = 0, v_x_rl2 = 0, v_x_rl3 = 0, v_dbeats = 0, v_dtgt = 0, v_dtm2 = 0, v_dw = 0, v_drd = 0, v_di0 = 0, v_df0 = 0, v_di1 = 0, v_dol2 = 0, v_dor2 = 0, v_dtc = 0, v_dfb = 0, v_wdl = 0, v_wdr = 0, v_rsc = 0, v_rin = 0, v_aw = 0, v_la = 0, v_va = 0, v_ya = 0, v_lb = 0, v_vb2 = 0, v_yb = 0, v_rw = 0, v_n0 = 0, v_n1 = 0, v_n2 = 0, v_n3 = 0, v_q0 = 0, v_q1 = 0, v_q2 = 0, v_q3 = 0, v_rdc = 0, v_rtime = 0, v_g0 = 0, v_g1 = 0, v_g2 = 0, v_g3 = 0, v_hs = 0, v_busl = 0, v_busr = 0, v_x_drlp = 0, v_x_drrp = 0, v_x_ddcl = 0, v_x_ddcr = 0, v_x_cenv = 0, v_x_cgr = 0, v_x_lofc = 0, v_x_lofl = 0, v_x_lofr = 0, v_dgn = 0, v_dbias = 0, v_dlpc = 0, v_ddcc = 0, v_dmk = 0, v_dsl = 0, v_dsr = 0, v_cgn = 0, v_cdet = 0, v_catk = 0, v_crls = 0, v_cth = 0, v_crt = 0, v_cgt = 0, v_lfs = 0, v_lst = 0, v_oll = 0, v_orl = 0, v_p_ol = 0, v_p_or = 0;
if ((((g_alive) < ((0.5))) ? 1.0 : 0.0)) {
v_fs = fs_;
v_pkd = std::exp(((-(1.0)) / (((0.09) * v_fs))));
v_gsm = ((1.0) - std::exp(((-(1.0)) / (((0.004) * v_fs)))));
v_p_beat = g_beat;
v_p_bint = g_bint;
v_p_lastph = g_lastph;
v_p_lastpos = g_lastpos;
v_p_free = g_freebeat;
v_p_cur = g_curstep;
v_p_playing = g_playing;
v_p_sn = g_stepn;
v_p_flm = g_flmany;
v_run0 = (0.0);
v_bph = in_[0];
v_qb = (0.0);
v_sqi = (0.0);
v_fq = (0.0);
v_dly = (0.0);
v_idx = (-(1.0));
v_adv = (0.0);
v_nst = (16.0);
v_nbar = (1.0);
v_tot = (16.0);
v_st0 = (0.0);
v_bar0 = (0.0);
v_col0 = (0.0);
v_ki = (0.0);
v_vb0 = (0.0);
v_tr0 = (0.0);
v_vl0 = (0.0);
v_vout = (0.0);
v_fi = (0.0);
v_fc0 = (0.0);
v_fr0 = (0.0);
v_fv0 = (0.0);
if ((((g_seqon) > ((0.5))) ? 1.0 : 0.0)) {
if ((((g_ssync) > ((0.5))) ? 1.0 : 0.0)) {
v_run0 = g_tplay;
if ((((g_tplay) > ((0.5))) ? 1.0 : 0.0)) {
if ((((v_bph) < ((v_p_lastph - (0.5)))) ? 1.0 : 0.0)) {
v_p_bint = (v_p_bint + (1.0));
}
if (((((((g_tpos) != (v_p_lastpos)) ? 1.0 : 0.0)) || ((((v_p_playing) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_bint = std::floor(((g_tpos - v_bph) + (0.5)));
v_p_lastpos = g_tpos;
}
}
v_p_beat = (v_p_bint + v_bph);
} else {
v_run0 = (1.0);
v_p_free = (v_p_free + ((g_bpm / (60.0)) / v_fs));
v_p_beat = v_p_free;
}
}
v_p_lastph = v_bph;
if ((((v_run0) > ((0.5))) ? 1.0 : 0.0)) {
v_qb = (v_p_beat * (4.0));
v_sqi = std::floor((v_qb + (0.000001)));
v_fq = (v_qb - v_sqi);
v_dly = ((((((std::fmod(v_sqi, (2.0)))) > ((0.5))) ? 1.0 : 0.0)) ? ((g_swing * (0.36))) : ((0.0)));
v_idx = (((((v_fq) >= (v_dly)) ? 1.0 : 0.0)) ? (v_sqi) : ((v_sqi - (1.0))));
v_nst = std::floor((g_seqlen + (0.5)));
v_nbar = (((((g_pbars) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_pbars) < ((1.5))) ? 1.0 : 0.0)) ? ((2.0)) : ((4.0))))));
v_tot = (v_nst * v_nbar);
if (((((((v_idx) != (v_p_cur)) ? 1.0 : 0.0)) && ((((v_idx) >= ((0.0))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_adv = (((((((((v_idx) == ((v_p_cur + (1.0)))) ? 1.0 : 0.0)) || (((((std::fmod(v_idx, v_tot))) != ((std::fmod(v_p_cur, v_tot)))) ? 1.0 : 0.0))) ? 1.0 : 0.0))) ? ((1.0)) : ((0.0)));
v_p_cur = v_idx;
}
if ((((v_adv) > ((0.5))) ? 1.0 : 0.0)) {
v_p_sn = (v_p_sn + (1.0));
v_st0 = std::fmod(v_idx, v_tot);
v_bar0 = std::floor((v_st0 / v_nst));
v_col0 = std::fmod(v_st0, v_nst);
gx_poke(b_meter, ((v_bar0 * (16.0)) + v_col0), (16.0), (0.0));
for (v_ki = (0.0); (((v_ki) < ((16.0))) ? 1.0 : 0.0); v_ki += (1.0)) {
v_vb0 = (v_ki * (2.0));
v_vl0 = gx_peek(b_pat, (((((v_bar0 * (16.0)) + v_ki)) * (16.0)) + v_col0), (0.0));
if ((((v_vl0) > ((0.5))) ? 1.0 : 0.0)) {
v_vout = ((((((((v_vl0) > ((1.5))) ? 1.0 : 0.0)) && ((((v_vl0) < ((2.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) ? (((0.62) + ((0.38) * g_accv))) : ((0.62)));
if ((((v_vl0) > ((2.5))) ? 1.0 : 0.0)) {
gx_poke(b_flm, (g_flam * v_fs), v_ki, (0.0));
v_p_flm = (1.0);
v_vout = (0.42);
}
v_tr0 = gx_peek(b_vtab, (v_vb0 + (1.0)), (0.0));
gx_poke(b_vtab, v_vout, v_vb0, (0.0));
gx_poke(b_vtab, (v_tr0 + (1.0)), (v_vb0 + (1.0)), (0.0));
}
}
}
} else if ((((v_p_playing) > ((0.5))) ? 1.0 : 0.0)) {
v_p_cur = (-(1.0));
v_p_free = (0.0);
}
if ((((v_p_flm) > ((0.5))) ? 1.0 : 0.0)) {
v_p_flm = (0.0);
for (v_fi = (0.0); (((v_fi) < ((16.0))) ? 1.0 : 0.0); v_fi += (1.0)) {
v_fc0 = gx_peek(b_flm, v_fi, (0.0));
if ((((v_fc0) > ((0.0))) ? 1.0 : 0.0)) {
v_fc0 = (v_fc0 - (1.0));
gx_poke(b_flm, v_fc0, v_fi, (0.0));
v_p_flm = (1.0);
if ((((v_fc0) <= ((0.0))) ? 1.0 : 0.0)) {
v_fr0 = gx_peek(b_vtab, ((v_fi * (2.0)) + (1.0)), (0.0));
gx_poke(b_vtab, ((0.62) + ((0.38) * g_accv)), (v_fi * (2.0)), (0.0));
gx_poke(b_vtab, (v_fr0 + (1.0)), ((v_fi * (2.0)) + (1.0)), (0.0));
}
}
}
}
v_p_playing = v_run0;
g_beat = v_p_beat;
g_bint = v_p_bint;
g_lastph = v_p_lastph;
g_lastpos = v_p_lastpos;
g_freebeat = v_p_free;
g_curstep = v_p_cur;
g_playing = v_p_playing;
g_stepn = v_p_sn;
g_flmany = v_p_flm;
gx_poke(b_meter, v_p_sn, (17.0), (0.0));
v_nz0 = noise_();
v_nz1 = noise_();
v_mt = g_mcnt;
g_mcnt = (((((v_mt) >= ((63.0))) ? 1.0 : 0.0)) ? ((0.0)) : ((v_mt + (1.0))));
v_chk_o = (0.0);
v_chk_cf = std::exp(((-(1.0)) / (((0.0035) * v_fs))));
v_metal = (0.0);
v_msum = (0.0);
v_mfi = ((1.0) / ((v_fs * (2.0))));
v_mtn = std::pow((2.0), (g_mtune * (0.25)));
v_mp0 = g_mph0;
v_mi0 = (((205.3) * v_mtn) * v_mfi);
v_mp1 = g_mph1;
v_mi1 = (((304.4) * v_mtn) * v_mfi);
v_mp2 = g_mph2;
v_mi2 = (((369.6) * v_mtn) * v_mfi);
v_mp3 = g_mph3;
v_mi3 = (((522.7) * v_mtn) * v_mfi);
v_mp4 = g_mph4;
v_mi4 = (((540.0) * v_mtn) * v_mfi);
v_mp5 = g_mph5;
v_mi5 = (((800.0) * v_mtn) * v_mfi);
v_mz1v = g_mz1;
v_mz2v = g_mz2;
v_mz3v = g_mz3;
v_mz4v = g_mz4;
v_mz5v = g_mz5;
v_ms0 = (0.0);
v_ms1 = (0.0);
v_vtcy = gx_peek(b_vtab, (27.0), (0.0));
v_vtoh = gx_peek(b_vtab, (29.0), (0.0));
v_vtch = gx_peek(b_vtab, (31.0), (0.0));
if (((((((((((((((((((g_cy_on) > ((0.5))) ? 1.0 : 0.0)) || ((((g_oh_on) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) || ((((g_ch_on) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) || ((((v_vtcy) != (g_cy_ltr)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) || ((((v_vtoh) != (g_oh_ltr)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) || ((((v_vtch) != (g_ch_ltr)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_msum = (0.0);
v_mp0 = (v_mp0 + v_mi0);
if ((((v_mp0) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp0 = (v_mp0 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp0, v_mi0));
v_mp1 = (v_mp1 + v_mi1);
if ((((v_mp1) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp1 = (v_mp1 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp1, v_mi1));
v_mp2 = (v_mp2 + v_mi2);
if ((((v_mp2) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp2 = (v_mp2 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp2, v_mi2));
v_mp3 = (v_mp3 + v_mi3);
if ((((v_mp3) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp3 = (v_mp3 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp3, v_mi3));
v_mp4 = (v_mp4 + v_mi4);
if ((((v_mp4) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp4 = (v_mp4 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp4, v_mi4));
v_mp5 = (v_mp5 + v_mi5);
if ((((v_mp5) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp5 = (v_mp5 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp5, v_mi5));
v_ms0 = (v_msum * (0.34));
v_msum = (0.0);
v_mp0 = (v_mp0 + v_mi0);
if ((((v_mp0) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp0 = (v_mp0 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp0, v_mi0));
v_mp1 = (v_mp1 + v_mi1);
if ((((v_mp1) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp1 = (v_mp1 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp1, v_mi1));
v_mp2 = (v_mp2 + v_mi2);
if ((((v_mp2) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp2 = (v_mp2 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp2, v_mi2));
v_mp3 = (v_mp3 + v_mi3);
if ((((v_mp3) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp3 = (v_mp3 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp3, v_mi3));
v_mp4 = (v_mp4 + v_mi4);
if ((((v_mp4) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp4 = (v_mp4 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp4, v_mi4));
v_mp5 = (v_mp5 + v_mi5);
if ((((v_mp5) >= ((1.0))) ? 1.0 : 0.0)) {
v_mp5 = (v_mp5 - (1.0));
}
v_msum = (v_msum + f_pulseblep(v_mp5, v_mi5));
v_ms1 = (v_msum * (0.34));
v_metal = ((((0.5) * v_mz2v) + ((0.2822) * ((v_mz1v + v_mz3v)))) - ((0.0322) * ((v_ms1 + v_mz5v))));
v_mz5v = v_mz3v;
v_mz4v = v_mz2v;
v_mz3v = v_mz1v;
v_mz2v = v_ms0;
v_mz1v = v_ms1;
}
g_mph0 = v_mp0;
g_mph1 = v_mp1;
g_mph2 = v_mp2;
g_mph3 = v_mp3;
g_mph4 = v_mp4;
g_mph5 = v_mp5;
g_mz1 = v_mz1v;
g_mz2 = v_mz2v;
g_mz3 = v_mz3v;
g_mz4 = v_mz4v;
g_mz5 = v_mz5v;
v_mixl = (0.0);
v_mixr = (0.0);
v_sdin = (0.0);
v_srin = (0.0);
v_sc_x = (0.0);
v_sc_hit = (0.0);
v_p_ch_on = g_ch_on;
v_p_ch_ltr = g_ch_ltr;
v_p_ch_gl = g_ch_gl;
v_p_ch_gr = g_ch_gr;
v_p_ch_pk = g_ch_pk;
v_p_ch_dsg = g_ch_dsg;
v_p_ch_gb = g_ch_gb;
v_p_ch_gh = g_ch_gh;
v_p_ch_e0 = g_ch_e0;
v_p_ch_ed = g_ch_ed;
v_p_ch_amp = g_ch_amp;
v_p_ch_ck = g_ch_ck;
v_p_ch_cd = g_ch_cd;
v_p_ch_f1 = g_ch_f1;
v_p_ch_f2 = g_ch_f2;
v_p_ch_h1 = g_ch_h1;
v_p_ch_h2 = g_ch_h2;
v_t_ch_y = (0.0);
v_t_ch_vv = (0.0);
v_t_ch_vc = (0.0);
v_t_ch_v = (0.0);
v_t_ch_z1 = (0.0);
v_t_ch_z2 = (0.0);
v_t_ch_t0 = (0.0);
v_t_ch_fh = (0.0);
v_t_ch_fb = (0.0);
v_t_ch_fl = (0.0);
v_t_ch_env = (0.0);
v_t_ch_u = (0.0);
v_t_ch_hh = (0.0);
v_t_ch_hb = (0.0);
v_t_ch_hl = (0.0);
v_t_ch_vv = gx_peek(b_vtab, (30.0), (0.0));
v_t_ch_vc = gx_peek(b_vtab, (31.0), (0.0));
if ((((v_t_ch_vc) != (v_p_ch_ltr)) ? 1.0 : 0.0)) {
v_p_ch_ltr = v_t_ch_vc;
v_t_ch_v = (((1.0) - g_vsens) + (g_vsens * v_t_ch_vv));
v_t_ch_z1 = noise_();
v_t_ch_z2 = noise_();
v_p_ch_on = (1.0);
v_chk_o = g_chkon;
v_t_ch_t0 = std::pow((2.0), (g_chtu * (0.25)));
v_p_ch_gb = std::tan(((3.141592653589793 * gx_min(((7100.0) * v_t_ch_t0), (v_fs * (0.45)))) / v_fs));
v_p_ch_gh = std::tan(((3.141592653589793 * gx_min(((((5800.0) + ((4300.0) * g_chto))) * v_t_ch_t0), (v_fs * (0.45)))) / v_fs));
v_p_ch_e0 = (1.0);
v_p_ch_ed = std::exp(((-(1.0)) / ((((((0.0085) * std::pow((5.0), g_chdc)) * (((1.0) + ((g_age * v_t_ch_z2) * (0.1)))))) * v_fs))));
v_p_ch_amp = v_t_ch_v;
v_p_ch_ck = (g_chsn * (0.5));
v_p_ch_cd = std::exp(((-(1.0)) / ((((0.0014)) * v_fs))));
v_p_ch_dsg = ((1.0) + ((7.0) * g_chdr));
if ((((g_sel) == ((15.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_ch_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_ch_fh = ((((v_metal - ((((0.42) + v_p_ch_gb)) * v_p_ch_f1)) - v_p_ch_f2)) / (((1.0) + (v_p_ch_gb * ((v_p_ch_gb + (0.42)))))));
v_t_ch_fb = ((v_p_ch_gb * v_t_ch_fh) + v_p_ch_f1);
v_p_ch_f1 = ((v_p_ch_gb * v_t_ch_fh) + v_t_ch_fb);
v_t_ch_fl = ((v_p_ch_gb * v_t_ch_fb) + v_p_ch_f2);
v_p_ch_f2 = ((v_p_ch_gb * v_t_ch_fb) + v_t_ch_fl);
v_t_ch_env = (v_p_ch_e0 + v_p_ch_ck);
v_p_ch_e0 = (v_p_ch_e0 * v_p_ch_ed);
v_p_ch_ck = (v_p_ch_ck * v_p_ch_cd);
v_t_ch_u = f_bendvca((v_t_ch_fb * (0.55)), v_t_ch_env);
v_t_ch_hh = ((((v_t_ch_u - ((((0.9) + v_p_ch_gh)) * v_p_ch_h1)) - v_p_ch_h2)) / (((1.0) + (v_p_ch_gh * ((v_p_ch_gh + (0.9)))))));
v_t_ch_hb = ((v_p_ch_gh * v_t_ch_hh) + v_p_ch_h1);
v_p_ch_h1 = ((v_p_ch_gh * v_t_ch_hh) + v_t_ch_hb);
v_t_ch_hl = ((v_p_ch_gh * v_t_ch_hb) + v_p_ch_h2);
v_p_ch_h2 = ((v_p_ch_gh * v_t_ch_hb) + v_t_ch_hl);
v_t_ch_y = ((v_t_ch_hh * (4.6)) * v_p_ch_amp);
if ((((v_p_ch_e0) < ((0.0002))) ? 1.0 : 0.0)) {
v_p_ch_on = (0.0);
}
if ((((g_chdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_ch_y = (std::tanh((v_t_ch_y * v_p_ch_dsg)) / (((1.0) + ((2.2) * g_chdr))));
}
}
v_p_ch_gl = (v_p_ch_gl + (((g_chgl - v_p_ch_gl)) * v_gsm));
v_p_ch_gr = (v_p_ch_gr + (((g_chgr - v_p_ch_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_ch_y * v_p_ch_gl));
v_mixr = (v_mixr + (v_t_ch_y * v_p_ch_gr));
v_sdin = (v_sdin + (v_t_ch_y * g_chsd));
v_srin = (v_srin + (v_t_ch_y * g_chsr));
v_p_ch_pk = gx_max(((std::fabs(v_t_ch_y) * ((v_p_ch_gl + v_p_ch_gr))) * (0.7071)), (v_p_ch_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_ch_pk, (15.0), (0.0));
}
if ((((g_sel) == ((15.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_ch_y;
}
g_ch_on = v_p_ch_on;
g_ch_ltr = v_p_ch_ltr;
g_ch_gl = v_p_ch_gl;
g_ch_gr = v_p_ch_gr;
g_ch_pk = v_p_ch_pk;
g_ch_dsg = v_p_ch_dsg;
g_ch_gb = v_p_ch_gb;
g_ch_gh = v_p_ch_gh;
g_ch_e0 = v_p_ch_e0;
g_ch_ed = v_p_ch_ed;
g_ch_amp = v_p_ch_amp;
g_ch_ck = v_p_ch_ck;
g_ch_cd = v_p_ch_cd;
g_ch_f1 = v_p_ch_f1;
g_ch_f2 = v_p_ch_f2;
g_ch_h1 = v_p_ch_h1;
g_ch_h2 = v_p_ch_h2;
v_p_oh_on = g_oh_on;
v_p_oh_ltr = g_oh_ltr;
v_p_oh_gl = g_oh_gl;
v_p_oh_gr = g_oh_gr;
v_p_oh_pk = g_oh_pk;
v_p_oh_dsg = g_oh_dsg;
v_p_oh_gb = g_oh_gb;
v_p_oh_gh = g_oh_gh;
v_p_oh_e0 = g_oh_e0;
v_p_oh_ed = g_oh_ed;
v_p_oh_amp = g_oh_amp;
v_p_oh_ck = g_oh_ck;
v_p_oh_cd = g_oh_cd;
v_p_oh_f1 = g_oh_f1;
v_p_oh_f2 = g_oh_f2;
v_p_oh_h1 = g_oh_h1;
v_p_oh_h2 = g_oh_h2;
v_t_oh_y = (0.0);
v_t_oh_vv = (0.0);
v_t_oh_vc = (0.0);
v_t_oh_v = (0.0);
v_t_oh_z1 = (0.0);
v_t_oh_z2 = (0.0);
v_t_oh_t0 = (0.0);
v_t_oh_fh = (0.0);
v_t_oh_fb = (0.0);
v_t_oh_fl = (0.0);
v_t_oh_env = (0.0);
v_t_oh_u = (0.0);
v_t_oh_hh = (0.0);
v_t_oh_hb = (0.0);
v_t_oh_hl = (0.0);
v_t_oh_vv = gx_peek(b_vtab, (28.0), (0.0));
v_t_oh_vc = gx_peek(b_vtab, (29.0), (0.0));
if ((((v_t_oh_vc) != (v_p_oh_ltr)) ? 1.0 : 0.0)) {
v_p_oh_ltr = v_t_oh_vc;
v_t_oh_v = (((1.0) - g_vsens) + (g_vsens * v_t_oh_vv));
v_t_oh_z1 = noise_();
v_t_oh_z2 = noise_();
v_p_oh_on = (1.0);
v_t_oh_t0 = std::pow((2.0), (g_ohtu * (0.25)));
v_p_oh_gb = std::tan(((3.141592653589793 * gx_min(((7100.0) * v_t_oh_t0), (v_fs * (0.45)))) / v_fs));
v_p_oh_gh = std::tan(((3.141592653589793 * gx_min(((((5800.0) + ((4300.0) * g_ohto))) * v_t_oh_t0), (v_fs * (0.45)))) / v_fs));
v_p_oh_e0 = (1.0);
v_p_oh_ed = std::exp(((-(1.0)) / ((((((0.035) * std::pow((10.0), g_ohdc)) * (((1.0) + ((g_age * v_t_oh_z2) * (0.1)))))) * v_fs))));
v_p_oh_amp = v_t_oh_v;
v_p_oh_ck = (g_ohsn * (0.5));
v_p_oh_cd = std::exp(((-(1.0)) / ((((0.0014)) * v_fs))));
v_p_oh_dsg = ((1.0) + ((7.0) * g_ohdr));
if ((((g_sel) == ((14.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_oh_on) > ((0.5))) ? 1.0 : 0.0)) {
if ((((v_chk_o) > ((0.5))) ? 1.0 : 0.0)) {
v_p_oh_ed = v_chk_cf;
}
v_t_oh_fh = ((((v_metal - ((((0.42) + v_p_oh_gb)) * v_p_oh_f1)) - v_p_oh_f2)) / (((1.0) + (v_p_oh_gb * ((v_p_oh_gb + (0.42)))))));
v_t_oh_fb = ((v_p_oh_gb * v_t_oh_fh) + v_p_oh_f1);
v_p_oh_f1 = ((v_p_oh_gb * v_t_oh_fh) + v_t_oh_fb);
v_t_oh_fl = ((v_p_oh_gb * v_t_oh_fb) + v_p_oh_f2);
v_p_oh_f2 = ((v_p_oh_gb * v_t_oh_fb) + v_t_oh_fl);
v_t_oh_env = (v_p_oh_e0 + v_p_oh_ck);
v_p_oh_e0 = (v_p_oh_e0 * v_p_oh_ed);
v_p_oh_ck = (v_p_oh_ck * v_p_oh_cd);
v_t_oh_u = f_bendvca((v_t_oh_fb * (0.55)), v_t_oh_env);
v_t_oh_hh = ((((v_t_oh_u - ((((0.9) + v_p_oh_gh)) * v_p_oh_h1)) - v_p_oh_h2)) / (((1.0) + (v_p_oh_gh * ((v_p_oh_gh + (0.9)))))));
v_t_oh_hb = ((v_p_oh_gh * v_t_oh_hh) + v_p_oh_h1);
v_p_oh_h1 = ((v_p_oh_gh * v_t_oh_hh) + v_t_oh_hb);
v_t_oh_hl = ((v_p_oh_gh * v_t_oh_hb) + v_p_oh_h2);
v_p_oh_h2 = ((v_p_oh_gh * v_t_oh_hb) + v_t_oh_hl);
v_t_oh_y = ((v_t_oh_hh * (2.9)) * v_p_oh_amp);
if ((((v_p_oh_e0) < ((0.0002))) ? 1.0 : 0.0)) {
v_p_oh_on = (0.0);
}
if ((((g_ohdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_oh_y = (std::tanh((v_t_oh_y * v_p_oh_dsg)) / (((1.0) + ((2.2) * g_ohdr))));
}
}
v_p_oh_gl = (v_p_oh_gl + (((g_ohgl - v_p_oh_gl)) * v_gsm));
v_p_oh_gr = (v_p_oh_gr + (((g_ohgr - v_p_oh_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_oh_y * v_p_oh_gl));
v_mixr = (v_mixr + (v_t_oh_y * v_p_oh_gr));
v_sdin = (v_sdin + (v_t_oh_y * g_ohsd));
v_srin = (v_srin + (v_t_oh_y * g_ohsr));
v_p_oh_pk = gx_max(((std::fabs(v_t_oh_y) * ((v_p_oh_gl + v_p_oh_gr))) * (0.7071)), (v_p_oh_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_oh_pk, (14.0), (0.0));
}
if ((((g_sel) == ((14.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_oh_y;
}
g_oh_on = v_p_oh_on;
g_oh_ltr = v_p_oh_ltr;
g_oh_gl = v_p_oh_gl;
g_oh_gr = v_p_oh_gr;
g_oh_pk = v_p_oh_pk;
g_oh_dsg = v_p_oh_dsg;
g_oh_gb = v_p_oh_gb;
g_oh_gh = v_p_oh_gh;
g_oh_e0 = v_p_oh_e0;
g_oh_ed = v_p_oh_ed;
g_oh_amp = v_p_oh_amp;
g_oh_ck = v_p_oh_ck;
g_oh_cd = v_p_oh_cd;
g_oh_f1 = v_p_oh_f1;
g_oh_f2 = v_p_oh_f2;
g_oh_h1 = v_p_oh_h1;
g_oh_h2 = v_p_oh_h2;
v_p_cy_on = g_cy_on;
v_p_cy_ltr = g_cy_ltr;
v_p_cy_gl = g_cy_gl;
v_p_cy_gr = g_cy_gr;
v_p_cy_pk = g_cy_pk;
v_p_cy_dsg = g_cy_dsg;
v_p_cy_gb = g_cy_gb;
v_p_cy_gc = g_cy_gc;
v_p_cy_gh = g_cy_gh;
v_p_cy_gx = g_cy_gx;
v_p_cy_e0 = g_cy_e0;
v_p_cy_e1 = g_cy_e1;
v_p_cy_e2 = g_cy_e2;
v_p_cy_d0 = g_cy_d0;
v_p_cy_d1 = g_cy_d1;
v_p_cy_d2 = g_cy_d2;
v_p_cy_amp = g_cy_amp;
v_p_cy_lo = g_cy_lo;
v_p_cy_hi = g_cy_hi;
v_p_cy_ck = g_cy_ck;
v_p_cy_f1 = g_cy_f1;
v_p_cy_f2 = g_cy_f2;
v_p_cy_m1 = g_cy_m1;
v_p_cy_m2 = g_cy_m2;
v_p_cy_a1 = g_cy_a1;
v_p_cy_a2 = g_cy_a2;
v_p_cy_h1 = g_cy_h1;
v_p_cy_h2 = g_cy_h2;
v_t_cy_y = (0.0);
v_t_cy_vv = (0.0);
v_t_cy_vc = (0.0);
v_t_cy_v = (0.0);
v_t_cy_z1 = (0.0);
v_t_cy_z2 = (0.0);
v_t_cy_t0 = (0.0);
v_t_cy_fh = (0.0);
v_t_cy_fb = (0.0);
v_t_cy_fl = (0.0);
v_t_cy_mh = (0.0);
v_t_cy_mb = (0.0);
v_t_cy_ml = (0.0);
v_t_cy_tick = (0.0);
v_t_cy_body = (0.0);
v_t_cy_tail = (0.0);
v_t_cy_ah = (0.0);
v_t_cy_ab = (0.0);
v_t_cy_al = (0.0);
v_t_cy_hh = (0.0);
v_t_cy_hb = (0.0);
v_t_cy_hl = (0.0);
v_t_cy_vv = gx_peek(b_vtab, (26.0), (0.0));
v_t_cy_vc = gx_peek(b_vtab, (27.0), (0.0));
if ((((v_t_cy_vc) != (v_p_cy_ltr)) ? 1.0 : 0.0)) {
v_p_cy_ltr = v_t_cy_vc;
v_t_cy_v = (((1.0) - g_vsens) + (g_vsens * v_t_cy_vv));
v_t_cy_z1 = noise_();
v_t_cy_z2 = noise_();
v_p_cy_on = (1.0);
v_t_cy_t0 = std::pow((2.0), (g_cytu * (0.25)));
v_p_cy_gb = std::tan(((3.141592653589793 * gx_min(((3440.0) * v_t_cy_t0), (v_fs * (0.45)))) / v_fs));
v_p_cy_gc = std::tan(((3.141592653589793 * gx_min(((7100.0) * v_t_cy_t0), (v_fs * (0.45)))) / v_fs));
v_p_cy_gh = std::tan(((3.141592653589793 * gx_min(((8400.0) * v_t_cy_t0), (v_fs * (0.45)))) / v_fs));
v_p_cy_gx = std::tan(((3.141592653589793 * gx_min(((2600.0) * v_t_cy_t0), (v_fs * (0.45)))) / v_fs));
v_p_cy_e0 = (1.0);
v_p_cy_e1 = (1.0);
v_p_cy_e2 = (1.0);
v_p_cy_d0 = std::exp(((-(1.0)) / ((((0.022)) * v_fs))));
v_p_cy_d1 = std::exp(((-(1.0)) / ((((((0.05) * std::pow((5.0), g_cydc)) * (((1.0) + ((g_age * v_t_cy_z2) * (0.1)))))) * v_fs))));
v_p_cy_d2 = std::exp(((-(1.0)) / ((((((0.075) * std::pow((9.0), g_cydc)) * (((1.0) + ((g_age * v_t_cy_z1) * (0.1)))))) * v_fs))));
v_p_cy_amp = v_t_cy_v;
v_p_cy_lo = ((1.0) - ((0.72) * g_cyto));
v_p_cy_hi = ((0.34) + ((0.66) * g_cyto));
v_p_cy_ck = ((0.25) + (g_cysn * (0.75)));
v_p_cy_dsg = ((1.0) + ((7.0) * g_cydr));
if ((((g_sel) == ((13.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_cy_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_cy_fh = ((((v_metal - ((((0.7) + v_p_cy_gb)) * v_p_cy_f1)) - v_p_cy_f2)) / (((1.0) + (v_p_cy_gb * ((v_p_cy_gb + (0.7)))))));
v_t_cy_fb = ((v_p_cy_gb * v_t_cy_fh) + v_p_cy_f1);
v_p_cy_f1 = ((v_p_cy_gb * v_t_cy_fh) + v_t_cy_fb);
v_t_cy_fl = ((v_p_cy_gb * v_t_cy_fb) + v_p_cy_f2);
v_p_cy_f2 = ((v_p_cy_gb * v_t_cy_fb) + v_t_cy_fl);
v_t_cy_mh = ((((v_metal - ((((0.45) + v_p_cy_gc)) * v_p_cy_m1)) - v_p_cy_m2)) / (((1.0) + (v_p_cy_gc * ((v_p_cy_gc + (0.45)))))));
v_t_cy_mb = ((v_p_cy_gc * v_t_cy_mh) + v_p_cy_m1);
v_p_cy_m1 = ((v_p_cy_gc * v_t_cy_mh) + v_t_cy_mb);
v_t_cy_ml = ((v_p_cy_gc * v_t_cy_mb) + v_p_cy_m2);
v_p_cy_m2 = ((v_p_cy_gc * v_t_cy_mb) + v_t_cy_ml);
v_t_cy_tick = f_bendvca((v_t_cy_fb * (0.55)), (v_p_cy_e0 * v_p_cy_ck));
v_t_cy_body = f_bendvca((v_t_cy_fb * (0.5)), (v_p_cy_e1 * (0.7)));
v_t_cy_tail = f_bendvca((v_t_cy_mb * (0.6)), v_p_cy_e2);
v_p_cy_e0 = (v_p_cy_e0 * v_p_cy_d0);
v_p_cy_e1 = (v_p_cy_e1 * v_p_cy_d1);
v_p_cy_e2 = (v_p_cy_e2 * v_p_cy_d2);
v_t_cy_ah = ((((((v_t_cy_tick + v_t_cy_body)) - ((((0.9) + v_p_cy_gx)) * v_p_cy_a1)) - v_p_cy_a2)) / (((1.0) + (v_p_cy_gx * ((v_p_cy_gx + (0.9)))))));
v_t_cy_ab = ((v_p_cy_gx * v_t_cy_ah) + v_p_cy_a1);
v_p_cy_a1 = ((v_p_cy_gx * v_t_cy_ah) + v_t_cy_ab);
v_t_cy_al = ((v_p_cy_gx * v_t_cy_ab) + v_p_cy_a2);
v_p_cy_a2 = ((v_p_cy_gx * v_t_cy_ab) + v_t_cy_al);
v_t_cy_hh = ((((v_t_cy_tail - ((((0.8) + v_p_cy_gh)) * v_p_cy_h1)) - v_p_cy_h2)) / (((1.0) + (v_p_cy_gh * ((v_p_cy_gh + (0.8)))))));
v_t_cy_hb = ((v_p_cy_gh * v_t_cy_hh) + v_p_cy_h1);
v_p_cy_h1 = ((v_p_cy_gh * v_t_cy_hh) + v_t_cy_hb);
v_t_cy_hl = ((v_p_cy_gh * v_t_cy_hb) + v_p_cy_h2);
v_p_cy_h2 = ((v_p_cy_gh * v_t_cy_hb) + v_t_cy_hl);
v_t_cy_y = (((((v_t_cy_ah * v_p_cy_lo) * (2.2)) + ((v_t_cy_hh * v_p_cy_hi) * (3.0)))) * v_p_cy_amp);
if ((((v_p_cy_e2) < ((0.00025))) ? 1.0 : 0.0)) {
v_p_cy_on = (0.0);
}
if ((((g_cydr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_cy_y = (std::tanh((v_t_cy_y * v_p_cy_dsg)) / (((1.0) + ((2.2) * g_cydr))));
}
}
v_p_cy_gl = (v_p_cy_gl + (((g_cygl - v_p_cy_gl)) * v_gsm));
v_p_cy_gr = (v_p_cy_gr + (((g_cygr - v_p_cy_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_cy_y * v_p_cy_gl));
v_mixr = (v_mixr + (v_t_cy_y * v_p_cy_gr));
v_sdin = (v_sdin + (v_t_cy_y * g_cysd));
v_srin = (v_srin + (v_t_cy_y * g_cysr));
v_p_cy_pk = gx_max(((std::fabs(v_t_cy_y) * ((v_p_cy_gl + v_p_cy_gr))) * (0.7071)), (v_p_cy_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_cy_pk, (13.0), (0.0));
}
if ((((g_sel) == ((13.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_cy_y;
}
g_cy_on = v_p_cy_on;
g_cy_ltr = v_p_cy_ltr;
g_cy_gl = v_p_cy_gl;
g_cy_gr = v_p_cy_gr;
g_cy_pk = v_p_cy_pk;
g_cy_dsg = v_p_cy_dsg;
g_cy_gb = v_p_cy_gb;
g_cy_gc = v_p_cy_gc;
g_cy_gh = v_p_cy_gh;
g_cy_gx = v_p_cy_gx;
g_cy_e0 = v_p_cy_e0;
g_cy_e1 = v_p_cy_e1;
g_cy_e2 = v_p_cy_e2;
g_cy_d0 = v_p_cy_d0;
g_cy_d1 = v_p_cy_d1;
g_cy_d2 = v_p_cy_d2;
g_cy_amp = v_p_cy_amp;
g_cy_lo = v_p_cy_lo;
g_cy_hi = v_p_cy_hi;
g_cy_ck = v_p_cy_ck;
g_cy_f1 = v_p_cy_f1;
g_cy_f2 = v_p_cy_f2;
g_cy_m1 = v_p_cy_m1;
g_cy_m2 = v_p_cy_m2;
g_cy_a1 = v_p_cy_a1;
g_cy_a2 = v_p_cy_a2;
g_cy_h1 = v_p_cy_h1;
g_cy_h2 = v_p_cy_h2;
v_p_cb_on = g_cb_on;
v_p_cb_ltr = g_cb_ltr;
v_p_cb_gl = g_cb_gl;
v_p_cb_gr = g_cb_gr;
v_p_cb_pk = g_cb_pk;
v_p_cb_dsg = g_cb_dsg;
v_p_cb_ia = g_cb_ia;
v_p_cb_ib = g_cb_ib;
v_p_cb_g = g_cb_g;
v_p_cb_ea = g_cb_ea;
v_p_cb_ed = g_cb_ed;
v_p_cb_eb = g_cb_eb;
v_p_cb_ee = g_cb_ee;
v_p_cb_amp = g_cb_amp;
v_p_cb_mx = g_cb_mx;
v_p_cb_hpa = g_cb_hpa;
v_p_cb_pa = g_cb_pa;
v_p_cb_pb = g_cb_pb;
v_p_cb_f1 = g_cb_f1;
v_p_cb_f2 = g_cb_f2;
v_p_cb_hp1 = g_cb_hp1;
v_t_cb_y = (0.0);
v_t_cb_vv = (0.0);
v_t_cb_vc = (0.0);
v_t_cb_v = (0.0);
v_t_cb_z1 = (0.0);
v_t_cb_z2 = (0.0);
v_t_cb_t0 = (0.0);
v_t_cb_sq = (0.0);
v_t_cb_env = (0.0);
v_t_cb_fh = (0.0);
v_t_cb_fb = (0.0);
v_t_cb_fl = (0.0);
v_t_cb_u = (0.0);
v_t_cb_vv = gx_peek(b_vtab, (24.0), (0.0));
v_t_cb_vc = gx_peek(b_vtab, (25.0), (0.0));
if ((((v_t_cb_vc) != (v_p_cb_ltr)) ? 1.0 : 0.0)) {
v_p_cb_ltr = v_t_cb_vc;
v_t_cb_v = (((1.0) - g_vsens) + (g_vsens * v_t_cb_vv));
v_t_cb_z1 = noise_();
v_t_cb_z2 = noise_();
v_p_cb_on = (1.0);
v_t_cb_t0 = (std::pow((2.0), (g_cbtu * (0.58333))) * (((1.0) + ((g_age * v_t_cb_z1) * (0.012)))));
v_p_cb_ia = (((540.0) * v_t_cb_t0) / v_fs);
v_p_cb_ib = (((800.0) * v_t_cb_t0) / v_fs);
v_p_cb_g = std::tan(((3.141592653589793 * gx_min((((2150.0) + ((1300.0) * g_cbto))), (v_fs * (0.45)))) / v_fs));
v_p_cb_ea = (1.0);
v_p_cb_ed = std::exp(((-(1.0)) / (((((0.012) * std::pow((2.5), g_cbdc))) * v_fs))));
v_p_cb_eb = (1.0);
v_p_cb_ee = std::exp(((-(1.0)) / (((((0.05) * std::pow((7.0), g_cbdc))) * v_fs))));
v_p_cb_amp = v_t_cb_v;
v_p_cb_mx = ((0.08) + ((0.3) * g_cbsn));
v_p_cb_hpa = (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min((220.0), (v_fs * (0.45)))) / v_fs)))));
v_p_cb_dsg = ((1.0) + ((7.0) * g_cbdr));
if ((((g_sel) == ((12.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_cb_on) > ((0.5))) ? 1.0 : 0.0)) {
v_p_cb_pa = (v_p_cb_pa + v_p_cb_ia);
if ((((v_p_cb_pa) >= ((1.0))) ? 1.0 : 0.0)) {
v_p_cb_pa = (v_p_cb_pa - (1.0));
}
v_p_cb_pb = (v_p_cb_pb + v_p_cb_ib);
if ((((v_p_cb_pb) >= ((1.0))) ? 1.0 : 0.0)) {
v_p_cb_pb = (v_p_cb_pb - (1.0));
}
v_t_cb_sq = (f_pulseblep(v_p_cb_pa, v_p_cb_ia) + f_pulseblep(v_p_cb_pb, v_p_cb_ib));
v_t_cb_env = ((v_p_cb_ea * (((1.0) - v_p_cb_mx))) + (v_p_cb_eb * v_p_cb_mx));
v_p_cb_ea = (v_p_cb_ea * v_p_cb_ed);
v_p_cb_eb = (v_p_cb_eb * v_p_cb_ee);
v_t_cb_fh = ((((v_t_cb_sq - ((((0.75) + v_p_cb_g)) * v_p_cb_f1)) - v_p_cb_f2)) / (((1.0) + (v_p_cb_g * ((v_p_cb_g + (0.75)))))));
v_t_cb_fb = ((v_p_cb_g * v_t_cb_fh) + v_p_cb_f1);
v_p_cb_f1 = ((v_p_cb_g * v_t_cb_fh) + v_t_cb_fb);
v_t_cb_fl = ((v_p_cb_g * v_t_cb_fb) + v_p_cb_f2);
v_p_cb_f2 = ((v_p_cb_g * v_t_cb_fb) + v_t_cb_fl);
v_t_cb_u = std::tanh((f_bendvca((v_t_cb_fb * (1.1)), v_t_cb_env) * (3.0)));
v_p_cb_hp1 = (v_p_cb_hp1 + (v_p_cb_hpa * ((v_t_cb_u - v_p_cb_hp1))));
v_t_cb_y = ((((v_t_cb_u - v_p_cb_hp1)) * (0.78)) * v_p_cb_amp);
if ((((v_p_cb_eb) < ((0.0003))) ? 1.0 : 0.0)) {
v_p_cb_on = (0.0);
}
if ((((g_cbdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_cb_y = (std::tanh((v_t_cb_y * v_p_cb_dsg)) / (((1.0) + ((2.2) * g_cbdr))));
}
}
v_p_cb_gl = (v_p_cb_gl + (((g_cbgl - v_p_cb_gl)) * v_gsm));
v_p_cb_gr = (v_p_cb_gr + (((g_cbgr - v_p_cb_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_cb_y * v_p_cb_gl));
v_mixr = (v_mixr + (v_t_cb_y * v_p_cb_gr));
v_sdin = (v_sdin + (v_t_cb_y * g_cbsd));
v_srin = (v_srin + (v_t_cb_y * g_cbsr));
v_p_cb_pk = gx_max(((std::fabs(v_t_cb_y) * ((v_p_cb_gl + v_p_cb_gr))) * (0.7071)), (v_p_cb_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_cb_pk, (12.0), (0.0));
}
if ((((g_sel) == ((12.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_cb_y;
}
g_cb_on = v_p_cb_on;
g_cb_ltr = v_p_cb_ltr;
g_cb_gl = v_p_cb_gl;
g_cb_gr = v_p_cb_gr;
g_cb_pk = v_p_cb_pk;
g_cb_dsg = v_p_cb_dsg;
g_cb_ia = v_p_cb_ia;
g_cb_ib = v_p_cb_ib;
g_cb_g = v_p_cb_g;
g_cb_ea = v_p_cb_ea;
g_cb_ed = v_p_cb_ed;
g_cb_eb = v_p_cb_eb;
g_cb_ee = v_p_cb_ee;
g_cb_amp = v_p_cb_amp;
g_cb_mx = v_p_cb_mx;
g_cb_hpa = v_p_cb_hpa;
g_cb_pa = v_p_cb_pa;
g_cb_pb = v_p_cb_pb;
g_cb_f1 = v_p_cb_f1;
g_cb_f2 = v_p_cb_f2;
g_cb_hp1 = v_p_cb_hp1;
v_p_ma_on = g_ma_on;
v_p_ma_ltr = g_ma_ltr;
v_p_ma_gl = g_ma_gl;
v_p_ma_gr = g_ma_gr;
v_p_ma_pk = g_ma_pk;
v_p_ma_dsg = g_ma_dsg;
v_p_ma_g = g_ma_g;
v_p_ma_lpa = g_ma_lpa;
v_p_ma_at = g_ma_at;
v_p_ma_aa = g_ma_aa;
v_p_ma_tg = g_ma_tg;
v_p_ma_hold = g_ma_hold;
v_p_ma_dd = g_ma_dd;
v_p_ma_amp = g_ma_amp;
v_p_ma_f1 = g_ma_f1;
v_p_ma_f2 = g_ma_f2;
v_p_ma_lp = g_ma_lp;
v_p_ma_lq = g_ma_lq;
v_t_ma_y = (0.0);
v_t_ma_vv = (0.0);
v_t_ma_vc = (0.0);
v_t_ma_v = (0.0);
v_t_ma_z1 = (0.0);
v_t_ma_z2 = (0.0);
v_t_ma_t0 = (0.0);
v_t_ma_fh = (0.0);
v_t_ma_fb = (0.0);
v_t_ma_fl = (0.0);
v_t_ma_vv = gx_peek(b_vtab, (22.0), (0.0));
v_t_ma_vc = gx_peek(b_vtab, (23.0), (0.0));
if ((((v_t_ma_vc) != (v_p_ma_ltr)) ? 1.0 : 0.0)) {
v_p_ma_ltr = v_t_ma_vc;
v_t_ma_v = (((1.0) - g_vsens) + (g_vsens * v_t_ma_vv));
v_t_ma_z1 = noise_();
v_t_ma_z2 = noise_();
v_p_ma_on = (1.0);
v_p_ma_g = std::tan(((3.141592653589793 * gx_min((((3200.0) + ((3600.0) * g_mato))), (v_fs * (0.45)))) / v_fs));
v_p_ma_lpa = (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min((((7000.0) + ((8000.0) * g_mato))), (v_fs * (0.45)))) / v_fs)))));
v_p_ma_at = (0.0);
v_p_ma_aa = (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min((((1.0) / (0.0035)) / (6.283)), (v_fs * (0.45)))) / v_fs)))));
v_p_ma_tg = (1.0);
v_p_ma_hold = ((((0.006) + ((0.02) * g_masn))) * v_fs);
v_p_ma_dd = std::exp(((-(1.0)) / (((((0.012) * std::pow((5.0), g_madc))) * v_fs))));
v_p_ma_amp = v_t_ma_v;
v_p_ma_dsg = ((1.0) + ((7.0) * g_madr));
if ((((g_sel) == ((11.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_ma_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_ma_fh = ((((v_nz0 - ((((1.1) + v_p_ma_g)) * v_p_ma_f1)) - v_p_ma_f2)) / (((1.0) + (v_p_ma_g * ((v_p_ma_g + (1.1)))))));
v_t_ma_fb = ((v_p_ma_g * v_t_ma_fh) + v_p_ma_f1);
v_p_ma_f1 = ((v_p_ma_g * v_t_ma_fh) + v_t_ma_fb);
v_t_ma_fl = ((v_p_ma_g * v_t_ma_fb) + v_p_ma_f2);
v_p_ma_f2 = ((v_p_ma_g * v_t_ma_fb) + v_t_ma_fl);
v_p_ma_at = (v_p_ma_at + (v_p_ma_aa * ((v_p_ma_tg - v_p_ma_at))));
v_p_ma_hold = (v_p_ma_hold - (1.0));
if ((((v_p_ma_hold) <= ((0.0))) ? 1.0 : 0.0)) {
v_p_ma_tg = (v_p_ma_tg * v_p_ma_dd);
}
v_p_ma_lp = (v_p_ma_lp + (v_p_ma_lpa * ((v_t_ma_fh - v_p_ma_lp))));
v_p_ma_lq = (v_p_ma_lq + (v_p_ma_lpa * ((v_p_ma_lp - v_p_ma_lq))));
v_t_ma_y = (((v_p_ma_lq * v_p_ma_at) * (1.5)) * v_p_ma_amp);
if (((((((v_p_ma_hold) <= ((0.0))) ? 1.0 : 0.0)) && ((((v_p_ma_at) < ((0.0002))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_ma_on = (0.0);
}
if ((((g_madr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_ma_y = (std::tanh((v_t_ma_y * v_p_ma_dsg)) / (((1.0) + ((2.2) * g_madr))));
}
}
v_p_ma_gl = (v_p_ma_gl + (((g_magl - v_p_ma_gl)) * v_gsm));
v_p_ma_gr = (v_p_ma_gr + (((g_magr - v_p_ma_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_ma_y * v_p_ma_gl));
v_mixr = (v_mixr + (v_t_ma_y * v_p_ma_gr));
v_sdin = (v_sdin + (v_t_ma_y * g_masd));
v_srin = (v_srin + (v_t_ma_y * g_masr));
v_p_ma_pk = gx_max(((std::fabs(v_t_ma_y) * ((v_p_ma_gl + v_p_ma_gr))) * (0.7071)), (v_p_ma_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_ma_pk, (11.0), (0.0));
}
if ((((g_sel) == ((11.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_ma_y;
}
g_ma_on = v_p_ma_on;
g_ma_ltr = v_p_ma_ltr;
g_ma_gl = v_p_ma_gl;
g_ma_gr = v_p_ma_gr;
g_ma_pk = v_p_ma_pk;
g_ma_dsg = v_p_ma_dsg;
g_ma_g = v_p_ma_g;
g_ma_lpa = v_p_ma_lpa;
g_ma_at = v_p_ma_at;
g_ma_aa = v_p_ma_aa;
g_ma_tg = v_p_ma_tg;
g_ma_hold = v_p_ma_hold;
g_ma_dd = v_p_ma_dd;
g_ma_amp = v_p_ma_amp;
g_ma_f1 = v_p_ma_f1;
g_ma_f2 = v_p_ma_f2;
g_ma_lp = v_p_ma_lp;
g_ma_lq = v_p_ma_lq;
v_p_cp_on = g_cp_on;
v_p_cp_ltr = g_cp_ltr;
v_p_cp_gl = g_cp_gl;
v_p_cp_gr = g_cp_gr;
v_p_cp_pk = g_cp_pk;
v_p_cp_dsg = g_cp_dsg;
v_p_cp_g = g_cp_g;
v_p_cp_st = g_cp_st;
v_p_cp_ct = g_cp_ct;
v_p_cp_ctl = g_cp_ctl;
v_p_cp_bu = g_cp_bu;
v_p_cp_bd = g_cp_bd;
v_p_cp_amp = g_cp_amp;
v_p_cp_tl = g_cp_tl;
v_p_cp_td = g_cp_td;
v_p_cp_hpa = g_cp_hpa;
v_p_cp_f1 = g_cp_f1;
v_p_cp_f2 = g_cp_f2;
v_p_cp_hp1 = g_cp_hp1;
v_t_cp_y = (0.0);
v_t_cp_vv = (0.0);
v_t_cp_vc = (0.0);
v_t_cp_v = (0.0);
v_t_cp_z1 = (0.0);
v_t_cp_z2 = (0.0);
v_t_cp_t0 = (0.0);
v_t_cp_env = (0.0);
v_t_cp_n = (0.0);
v_t_cp_fh = (0.0);
v_t_cp_fb = (0.0);
v_t_cp_fl = (0.0);
v_t_cp_vv = gx_peek(b_vtab, (20.0), (0.0));
v_t_cp_vc = gx_peek(b_vtab, (21.0), (0.0));
if ((((v_t_cp_vc) != (v_p_cp_ltr)) ? 1.0 : 0.0)) {
v_p_cp_ltr = v_t_cp_vc;
v_t_cp_v = (((1.0) - g_vsens) + (g_vsens * v_t_cp_vv));
v_t_cp_z1 = noise_();
v_t_cp_z2 = noise_();
v_p_cp_on = (1.0);
v_p_cp_g = std::tan(((3.141592653589793 * gx_min((((650.0) + ((1100.0) * g_cpto))), (v_fs * (0.45)))) / v_fs));
v_p_cp_st = (0.0);
v_p_cp_ct = ((((0.0075) + ((0.007) * g_cpsn))) * v_fs);
v_p_cp_ctl = v_p_cp_ct;
v_p_cp_bu = (1.0);
v_p_cp_bd = std::exp(((-(1.0)) / ((((0.0034)) * v_fs))));
v_p_cp_amp = v_t_cp_v;
v_p_cp_tl = (0.0);
v_p_cp_td = std::exp(((-(1.0)) / (((((0.028) * std::pow((7.0), g_cpdc))) * v_fs))));
v_p_cp_hpa = (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min((320.0), (v_fs * (0.45)))) / v_fs)))));
v_p_cp_dsg = ((1.0) + ((7.0) * g_cpdr));
if ((((g_sel) == ((10.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_cp_on) > ((0.5))) ? 1.0 : 0.0)) {
v_p_cp_ct = (v_p_cp_ct - (1.0));
if (((((((v_p_cp_ct) <= ((0.0))) ? 1.0 : 0.0)) && ((((v_p_cp_st) < ((2.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_cp_st = (v_p_cp_st + (1.0));
v_p_cp_ct = (v_p_cp_ctl * (((1.0) + ((0.1) * v_p_cp_st))));
v_p_cp_bu = (1.0);
if ((((v_p_cp_st) > ((2.5))) ? 1.0 : 0.0)) {
v_p_cp_tl = (1.0);
}
}
v_t_cp_env = gx_max(v_p_cp_bu, (v_p_cp_tl * (0.85)));
v_p_cp_bu = (v_p_cp_bu * v_p_cp_bd);
v_p_cp_tl = (v_p_cp_tl * v_p_cp_td);
v_t_cp_n = (v_nz1 * v_t_cp_env);
v_t_cp_fh = ((((v_t_cp_n - ((((0.62) + v_p_cp_g)) * v_p_cp_f1)) - v_p_cp_f2)) / (((1.0) + (v_p_cp_g * ((v_p_cp_g + (0.62)))))));
v_t_cp_fb = ((v_p_cp_g * v_t_cp_fh) + v_p_cp_f1);
v_p_cp_f1 = ((v_p_cp_g * v_t_cp_fh) + v_t_cp_fb);
v_t_cp_fl = ((v_p_cp_g * v_t_cp_fb) + v_p_cp_f2);
v_p_cp_f2 = ((v_p_cp_g * v_t_cp_fb) + v_t_cp_fl);
v_p_cp_hp1 = (v_p_cp_hp1 + (v_p_cp_hpa * ((v_t_cp_fb - v_p_cp_hp1))));
v_t_cp_y = ((std::tanh(((2.1) * ((v_t_cp_fb - v_p_cp_hp1)))) * (0.84)) * v_p_cp_amp);
if (((((((v_p_cp_st) > ((2.5))) ? 1.0 : 0.0)) && ((((v_p_cp_tl) < ((0.00015))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_cp_on = (0.0);
}
if ((((g_cpdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_cp_y = (std::tanh((v_t_cp_y * v_p_cp_dsg)) / (((1.0) + ((2.2) * g_cpdr))));
}
}
v_p_cp_gl = (v_p_cp_gl + (((g_cpgl - v_p_cp_gl)) * v_gsm));
v_p_cp_gr = (v_p_cp_gr + (((g_cpgr - v_p_cp_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_cp_y * v_p_cp_gl));
v_mixr = (v_mixr + (v_t_cp_y * v_p_cp_gr));
v_sdin = (v_sdin + (v_t_cp_y * g_cpsd));
v_srin = (v_srin + (v_t_cp_y * g_cpsr));
v_p_cp_pk = gx_max(((std::fabs(v_t_cp_y) * ((v_p_cp_gl + v_p_cp_gr))) * (0.7071)), (v_p_cp_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_cp_pk, (10.0), (0.0));
}
if ((((g_sel) == ((10.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_cp_y;
}
g_cp_on = v_p_cp_on;
g_cp_ltr = v_p_cp_ltr;
g_cp_gl = v_p_cp_gl;
g_cp_gr = v_p_cp_gr;
g_cp_pk = v_p_cp_pk;
g_cp_dsg = v_p_cp_dsg;
g_cp_g = v_p_cp_g;
g_cp_st = v_p_cp_st;
g_cp_ct = v_p_cp_ct;
g_cp_ctl = v_p_cp_ctl;
g_cp_bu = v_p_cp_bu;
g_cp_bd = v_p_cp_bd;
g_cp_amp = v_p_cp_amp;
g_cp_tl = v_p_cp_tl;
g_cp_td = v_p_cp_td;
g_cp_hpa = v_p_cp_hpa;
g_cp_f1 = v_p_cp_f1;
g_cp_f2 = v_p_cp_f2;
g_cp_hp1 = v_p_cp_hp1;
v_p_cl_on = g_cl_on;
v_p_cl_ltr = g_cl_ltr;
v_p_cl_gl = g_cl_gl;
v_p_cl_gr = g_cl_gr;
v_p_cl_pk = g_cl_pk;
v_p_cl_dsg = g_cl_dsg;
v_p_cl_ca = g_cl_ca;
v_p_cl_sa = g_cl_sa;
v_p_cl_cb = g_cl_cb;
v_p_cl_sb = g_cl_sb;
v_p_cl_ra = g_cl_ra;
v_p_cl_rb = g_cl_rb;
v_p_cl_rea = g_cl_rea;
v_p_cl_ima = g_cl_ima;
v_p_cl_reb = g_cl_reb;
v_p_cl_imb = g_cl_imb;
v_p_cl_amp = g_cl_amp;
v_p_cl_sat = g_cl_sat;
v_t_cl_y = (0.0);
v_t_cl_vv = (0.0);
v_t_cl_vc = (0.0);
v_t_cl_v = (0.0);
v_t_cl_z1 = (0.0);
v_t_cl_z2 = (0.0);
v_t_cl_t0 = (0.0);
v_t_cl_aa = (0.0);
v_t_cl_ba = (0.0);
v_t_cl_ab = (0.0);
v_t_cl_bb = (0.0);
v_t_cl_vv = gx_peek(b_vtab, (18.0), (0.0));
v_t_cl_vc = gx_peek(b_vtab, (19.0), (0.0));
if ((((v_t_cl_vc) != (v_p_cl_ltr)) ? 1.0 : 0.0)) {
v_p_cl_ltr = v_t_cl_vc;
v_t_cl_v = (((1.0) - g_vsens) + (g_vsens * v_t_cl_vv));
v_t_cl_z1 = noise_();
v_t_cl_z2 = noise_();
v_p_cl_on = (1.0);
v_t_cl_t0 = (std::pow((2.0), (g_cltu * (0.58333))) * (((1.0) + ((g_age * v_t_cl_z1) * (0.012)))));
v_p_cl_ca = std::cos((((2.0 * 3.141592653589793) * gx_min(((2480.0) * v_t_cl_t0), (v_fs * (0.45)))) / v_fs));
v_p_cl_sa = std::sin((((2.0 * 3.141592653589793) * gx_min(((2480.0) * v_t_cl_t0), (v_fs * (0.45)))) / v_fs));
v_p_cl_cb = std::cos((((2.0 * 3.141592653589793) * gx_min(((4150.0) * v_t_cl_t0), (v_fs * (0.45)))) / v_fs));
v_p_cl_sb = std::sin((((2.0 * 3.141592653589793) * gx_min(((4150.0) * v_t_cl_t0), (v_fs * (0.45)))) / v_fs));
v_p_cl_ra = std::exp(((-(1.0)) / (((((0.0052) * std::pow((4.0), g_cldc))) * v_fs))));
v_p_cl_rb = std::exp(((-(1.0)) / (((((0.0022) * std::pow((3.0), g_cldc))) * v_fs))));
v_p_cl_rea = ((v_p_cl_rea * (0.25)) + (1.0));
v_p_cl_ima = (v_p_cl_ima * (0.25));
v_p_cl_reb = ((v_p_cl_reb * (0.25)) + (g_clto * (0.6)));
v_p_cl_imb = (v_p_cl_imb * (0.25));
v_p_cl_amp = v_t_cl_v;
v_p_cl_sat = ((1.05) + ((1.6) * g_clsn));
v_p_cl_dsg = ((1.0) + ((7.0) * g_cldr));
if ((((g_sel) == ((9.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_cl_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_cl_aa = ((v_p_cl_rea * v_p_cl_ca) - (v_p_cl_ima * v_p_cl_sa));
v_t_cl_ba = ((v_p_cl_rea * v_p_cl_sa) + (v_p_cl_ima * v_p_cl_ca));
v_p_cl_rea = (v_t_cl_aa * v_p_cl_ra);
v_p_cl_ima = ((v_t_cl_ba * v_p_cl_ra) + (0.0));
v_t_cl_ab = ((v_p_cl_reb * v_p_cl_cb) - (v_p_cl_imb * v_p_cl_sb));
v_t_cl_bb = ((v_p_cl_reb * v_p_cl_sb) + (v_p_cl_imb * v_p_cl_cb));
v_p_cl_reb = (v_t_cl_ab * v_p_cl_rb);
v_p_cl_imb = ((v_t_cl_bb * v_p_cl_rb) + (0.0));
v_t_cl_y = ((std::tanh((v_p_cl_sat * ((v_p_cl_ima + v_p_cl_imb)))) * (0.68)) * v_p_cl_amp);
if ((((((v_p_cl_rea * v_p_cl_rea) + (v_p_cl_ima * v_p_cl_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_cl_on = (0.0);
}
if ((((g_cldr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_cl_y = (std::tanh((v_t_cl_y * v_p_cl_dsg)) / (((1.0) + ((2.2) * g_cldr))));
}
}
v_p_cl_gl = (v_p_cl_gl + (((g_clgl - v_p_cl_gl)) * v_gsm));
v_p_cl_gr = (v_p_cl_gr + (((g_clgr - v_p_cl_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_cl_y * v_p_cl_gl));
v_mixr = (v_mixr + (v_t_cl_y * v_p_cl_gr));
v_sdin = (v_sdin + (v_t_cl_y * g_clsd));
v_srin = (v_srin + (v_t_cl_y * g_clsr));
v_p_cl_pk = gx_max(((std::fabs(v_t_cl_y) * ((v_p_cl_gl + v_p_cl_gr))) * (0.7071)), (v_p_cl_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_cl_pk, (9.0), (0.0));
}
if ((((g_sel) == ((9.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_cl_y;
}
g_cl_on = v_p_cl_on;
g_cl_ltr = v_p_cl_ltr;
g_cl_gl = v_p_cl_gl;
g_cl_gr = v_p_cl_gr;
g_cl_pk = v_p_cl_pk;
g_cl_dsg = v_p_cl_dsg;
g_cl_ca = v_p_cl_ca;
g_cl_sa = v_p_cl_sa;
g_cl_cb = v_p_cl_cb;
g_cl_sb = v_p_cl_sb;
g_cl_ra = v_p_cl_ra;
g_cl_rb = v_p_cl_rb;
g_cl_rea = v_p_cl_rea;
g_cl_ima = v_p_cl_ima;
g_cl_reb = v_p_cl_reb;
g_cl_imb = v_p_cl_imb;
g_cl_amp = v_p_cl_amp;
g_cl_sat = v_p_cl_sat;
v_p_rs_on = g_rs_on;
v_p_rs_ltr = g_rs_ltr;
v_p_rs_gl = g_rs_gl;
v_p_rs_gr = g_rs_gr;
v_p_rs_pk = g_rs_pk;
v_p_rs_dsg = g_rs_dsg;
v_p_rs_ca = g_rs_ca;
v_p_rs_sa = g_rs_sa;
v_p_rs_cb = g_rs_cb;
v_p_rs_sb = g_rs_sb;
v_p_rs_ra = g_rs_ra;
v_p_rs_rb = g_rs_rb;
v_p_rs_rea = g_rs_rea;
v_p_rs_ima = g_rs_ima;
v_p_rs_reb = g_rs_reb;
v_p_rs_imb = g_rs_imb;
v_p_rs_amp = g_rs_amp;
v_p_rs_ma = g_rs_ma;
v_p_rs_mb = g_rs_mb;
v_p_rs_hpa = g_rs_hpa;
v_p_rs_sat = g_rs_sat;
v_p_rs_hp1 = g_rs_hp1;
v_t_rs_y = (0.0);
v_t_rs_vv = (0.0);
v_t_rs_vc = (0.0);
v_t_rs_v = (0.0);
v_t_rs_z1 = (0.0);
v_t_rs_z2 = (0.0);
v_t_rs_t0 = (0.0);
v_t_rs_aa = (0.0);
v_t_rs_ba = (0.0);
v_t_rs_ab = (0.0);
v_t_rs_bb = (0.0);
v_t_rs_u = (0.0);
v_t_rs_vv = gx_peek(b_vtab, (16.0), (0.0));
v_t_rs_vc = gx_peek(b_vtab, (17.0), (0.0));
if ((((v_t_rs_vc) != (v_p_rs_ltr)) ? 1.0 : 0.0)) {
v_p_rs_ltr = v_t_rs_vc;
v_t_rs_v = (((1.0) - g_vsens) + (g_vsens * v_t_rs_vv));
v_t_rs_z1 = noise_();
v_t_rs_z2 = noise_();
v_p_rs_on = (1.0);
v_t_rs_t0 = (std::pow((2.0), (g_rstu * (0.58333))) * (((1.0) + ((g_age * v_t_rs_z1) * (0.012)))));
v_p_rs_ca = std::cos((((2.0 * 3.141592653589793) * gx_min(((455.0) * v_t_rs_t0), (v_fs * (0.45)))) / v_fs));
v_p_rs_sa = std::sin((((2.0 * 3.141592653589793) * gx_min(((455.0) * v_t_rs_t0), (v_fs * (0.45)))) / v_fs));
v_p_rs_cb = std::cos((((2.0 * 3.141592653589793) * gx_min(((1667.0) * v_t_rs_t0), (v_fs * (0.45)))) / v_fs));
v_p_rs_sb = std::sin((((2.0 * 3.141592653589793) * gx_min(((1667.0) * v_t_rs_t0), (v_fs * (0.45)))) / v_fs));
v_p_rs_ra = std::exp(((-(1.0)) / (((((0.0045) * std::pow((5.0), g_rsdc))) * v_fs))));
v_p_rs_rb = std::exp(((-(1.0)) / (((((0.0025) * std::pow((4.0), g_rsdc))) * v_fs))));
v_p_rs_rea = ((v_p_rs_rea * (0.25)) + (1.0));
v_p_rs_ima = (v_p_rs_ima * (0.25));
v_p_rs_reb = ((v_p_rs_reb * (0.25)) + (1.0));
v_p_rs_imb = (v_p_rs_imb * (0.25));
v_p_rs_amp = v_t_rs_v;
v_p_rs_ma = ((1.0) - ((0.5) * g_rsto));
v_p_rs_mb = ((0.45) + ((0.75) * g_rsto));
v_p_rs_hpa = (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min((190.0), (v_fs * (0.45)))) / v_fs)))));
v_p_rs_sat = ((1.6) + ((3.0) * g_rssn));
v_p_rs_dsg = ((1.0) + ((7.0) * g_rsdr));
if ((((g_sel) == ((8.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_rs_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_rs_aa = ((v_p_rs_rea * v_p_rs_ca) - (v_p_rs_ima * v_p_rs_sa));
v_t_rs_ba = ((v_p_rs_rea * v_p_rs_sa) + (v_p_rs_ima * v_p_rs_ca));
v_p_rs_rea = (v_t_rs_aa * v_p_rs_ra);
v_p_rs_ima = ((v_t_rs_ba * v_p_rs_ra) + (0.0));
v_t_rs_ab = ((v_p_rs_reb * v_p_rs_cb) - (v_p_rs_imb * v_p_rs_sb));
v_t_rs_bb = ((v_p_rs_reb * v_p_rs_sb) + (v_p_rs_imb * v_p_rs_cb));
v_p_rs_reb = (v_t_rs_ab * v_p_rs_rb);
v_p_rs_imb = ((v_t_rs_bb * v_p_rs_rb) + (0.0));
v_t_rs_u = ((v_p_rs_ima * v_p_rs_ma) + (v_p_rs_imb * v_p_rs_mb));
if ((((v_t_rs_u) < ((0.0))) ? 1.0 : 0.0)) {
v_t_rs_u = (v_t_rs_u * (0.42));
}
v_t_rs_u = std::tanh((v_p_rs_sat * v_t_rs_u));
v_p_rs_hp1 = (v_p_rs_hp1 + (v_p_rs_hpa * ((v_t_rs_u - v_p_rs_hp1))));
v_t_rs_y = ((((v_t_rs_u - v_p_rs_hp1)) * v_p_rs_amp) * (0.72));
if ((((((v_p_rs_rea * v_p_rs_rea) + (v_p_rs_ima * v_p_rs_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_rs_on = (0.0);
}
if ((((g_rsdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_rs_y = (std::tanh((v_t_rs_y * v_p_rs_dsg)) / (((1.0) + ((2.2) * g_rsdr))));
}
}
v_p_rs_gl = (v_p_rs_gl + (((g_rsgl - v_p_rs_gl)) * v_gsm));
v_p_rs_gr = (v_p_rs_gr + (((g_rsgr - v_p_rs_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_rs_y * v_p_rs_gl));
v_mixr = (v_mixr + (v_t_rs_y * v_p_rs_gr));
v_sdin = (v_sdin + (v_t_rs_y * g_rssd));
v_srin = (v_srin + (v_t_rs_y * g_rssr));
v_p_rs_pk = gx_max(((std::fabs(v_t_rs_y) * ((v_p_rs_gl + v_p_rs_gr))) * (0.7071)), (v_p_rs_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_rs_pk, (8.0), (0.0));
}
if ((((g_sel) == ((8.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_rs_y;
}
g_rs_on = v_p_rs_on;
g_rs_ltr = v_p_rs_ltr;
g_rs_gl = v_p_rs_gl;
g_rs_gr = v_p_rs_gr;
g_rs_pk = v_p_rs_pk;
g_rs_dsg = v_p_rs_dsg;
g_rs_ca = v_p_rs_ca;
g_rs_sa = v_p_rs_sa;
g_rs_cb = v_p_rs_cb;
g_rs_sb = v_p_rs_sb;
g_rs_ra = v_p_rs_ra;
g_rs_rb = v_p_rs_rb;
g_rs_rea = v_p_rs_rea;
g_rs_ima = v_p_rs_ima;
g_rs_reb = v_p_rs_reb;
g_rs_imb = v_p_rs_imb;
g_rs_amp = v_p_rs_amp;
g_rs_ma = v_p_rs_ma;
g_rs_mb = v_p_rs_mb;
g_rs_hpa = v_p_rs_hpa;
g_rs_sat = v_p_rs_sat;
g_rs_hp1 = v_p_rs_hp1;
v_p_hc_on = g_hc_on;
v_p_hc_ltr = g_hc_ltr;
v_p_hc_gl = g_hc_gl;
v_p_hc_gr = g_hc_gr;
v_p_hc_pk = g_hc_pk;
v_p_hc_dsg = g_hc_dsg;
v_p_hc_w0 = g_hc_w0;
v_p_hc_bend = g_hc_bend;
v_p_hc_pe = g_hc_pe;
v_p_hc_pd = g_hc_pd;
v_p_hc_r = g_hc_r;
v_p_hc_rea = g_hc_rea;
v_p_hc_ima = g_hc_ima;
v_p_hc_amp = g_hc_amp;
v_p_hc_sat = g_hc_sat;
v_p_hc_ck = g_hc_ck;
v_p_hc_cd = g_hc_cd;
v_p_hc_clv = g_hc_clv;
v_t_hc_y = (0.0);
v_t_hc_vv = (0.0);
v_t_hc_vc = (0.0);
v_t_hc_v = (0.0);
v_t_hc_z1 = (0.0);
v_t_hc_z2 = (0.0);
v_t_hc_t0 = (0.0);
v_t_hc_wa = (0.0);
v_t_hc_ca = (0.0);
v_t_hc_sa = (0.0);
v_t_hc_aa = (0.0);
v_t_hc_ba = (0.0);
v_t_hc_ck = (0.0);
v_t_hc_vv = gx_peek(b_vtab, (14.0), (0.0));
v_t_hc_vc = gx_peek(b_vtab, (15.0), (0.0));
if ((((v_t_hc_vc) != (v_p_hc_ltr)) ? 1.0 : 0.0)) {
v_p_hc_ltr = v_t_hc_vc;
v_t_hc_v = (((1.0) - g_vsens) + (g_vsens * v_t_hc_vv));
v_t_hc_z1 = noise_();
v_t_hc_z2 = noise_();
v_p_hc_on = (1.0);
v_t_hc_t0 = (((372.0) * std::pow((2.0), (g_hctu * (0.58333)))) * (((1.0) + ((g_age * v_t_hc_z1) * (0.012)))));
v_p_hc_w0 = (((2.0 * 3.141592653589793) * v_t_hc_t0) / v_fs);
v_p_hc_bend = ((0.1) + ((0.16) * g_hcsn));
v_p_hc_pe = (1.0);
v_p_hc_pd = std::exp(((-(1.0)) / ((((0.012)) * v_fs))));
v_p_hc_r = std::exp(((-(1.0)) / ((((((0.05) * std::pow((5.0), (g_hcdc - (0.4)))) * (((1.0) + ((g_age * v_t_hc_z2) * (0.06)))))) * v_fs))));
v_p_hc_rea = ((v_p_hc_rea * (0.25)) + (1.0));
v_p_hc_ima = (v_p_hc_ima * (0.25));
v_p_hc_amp = v_t_hc_v;
v_p_hc_sat = ((1.0) + ((1.6) * g_hcto));
v_p_hc_ck = (1.0);
v_p_hc_cd = std::exp(((-(1.0)) / ((((0.0005)) * v_fs))));
v_p_hc_clv = ((0.05) + ((0.55) * g_hcsn));
v_p_hc_dsg = ((1.0) + ((7.0) * g_hcdr));
if ((((g_sel) == ((7.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_hc_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_hc_wa = (v_p_hc_w0 * (((1.0) + (v_p_hc_bend * v_p_hc_pe))));
v_t_hc_ca = ((1.0) - ((v_t_hc_wa * v_t_hc_wa) * (0.5)));
v_t_hc_sa = (v_t_hc_wa * (((1.0) - ((v_t_hc_wa * v_t_hc_wa) * (0.16666667)))));
v_t_hc_aa = ((v_p_hc_rea * v_t_hc_ca) - (v_p_hc_ima * v_t_hc_sa));
v_t_hc_ba = ((v_p_hc_rea * v_t_hc_sa) + (v_p_hc_ima * v_t_hc_ca));
v_p_hc_rea = (v_t_hc_aa * v_p_hc_r);
v_p_hc_ima = ((v_t_hc_ba * v_p_hc_r) + (0.0));
v_p_hc_pe = (v_p_hc_pe * v_p_hc_pd);
v_t_hc_ck = ((v_p_hc_ck * v_p_hc_clv) * (((0.5) + ((0.5) * v_nz0))));
v_p_hc_ck = (v_p_hc_ck * v_p_hc_cd);
v_t_hc_y = ((std::tanh((v_p_hc_sat * ((v_p_hc_ima + v_t_hc_ck)))) * (0.8)) * v_p_hc_amp);
if ((((((v_p_hc_rea * v_p_hc_rea) + (v_p_hc_ima * v_p_hc_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_hc_on = (0.0);
}
if ((((g_hcdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_hc_y = (std::tanh((v_t_hc_y * v_p_hc_dsg)) / (((1.0) + ((2.2) * g_hcdr))));
}
}
v_p_hc_gl = (v_p_hc_gl + (((g_hcgl - v_p_hc_gl)) * v_gsm));
v_p_hc_gr = (v_p_hc_gr + (((g_hcgr - v_p_hc_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_hc_y * v_p_hc_gl));
v_mixr = (v_mixr + (v_t_hc_y * v_p_hc_gr));
v_sdin = (v_sdin + (v_t_hc_y * g_hcsd));
v_srin = (v_srin + (v_t_hc_y * g_hcsr));
v_p_hc_pk = gx_max(((std::fabs(v_t_hc_y) * ((v_p_hc_gl + v_p_hc_gr))) * (0.7071)), (v_p_hc_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_hc_pk, (7.0), (0.0));
}
if ((((g_sel) == ((7.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_hc_y;
}
g_hc_on = v_p_hc_on;
g_hc_ltr = v_p_hc_ltr;
g_hc_gl = v_p_hc_gl;
g_hc_gr = v_p_hc_gr;
g_hc_pk = v_p_hc_pk;
g_hc_dsg = v_p_hc_dsg;
g_hc_w0 = v_p_hc_w0;
g_hc_bend = v_p_hc_bend;
g_hc_pe = v_p_hc_pe;
g_hc_pd = v_p_hc_pd;
g_hc_r = v_p_hc_r;
g_hc_rea = v_p_hc_rea;
g_hc_ima = v_p_hc_ima;
g_hc_amp = v_p_hc_amp;
g_hc_sat = v_p_hc_sat;
g_hc_ck = v_p_hc_ck;
g_hc_cd = v_p_hc_cd;
g_hc_clv = v_p_hc_clv;
v_p_mc_on = g_mc_on;
v_p_mc_ltr = g_mc_ltr;
v_p_mc_gl = g_mc_gl;
v_p_mc_gr = g_mc_gr;
v_p_mc_pk = g_mc_pk;
v_p_mc_dsg = g_mc_dsg;
v_p_mc_w0 = g_mc_w0;
v_p_mc_bend = g_mc_bend;
v_p_mc_pe = g_mc_pe;
v_p_mc_pd = g_mc_pd;
v_p_mc_r = g_mc_r;
v_p_mc_rea = g_mc_rea;
v_p_mc_ima = g_mc_ima;
v_p_mc_amp = g_mc_amp;
v_p_mc_sat = g_mc_sat;
v_p_mc_ck = g_mc_ck;
v_p_mc_cd = g_mc_cd;
v_p_mc_clv = g_mc_clv;
v_t_mc_y = (0.0);
v_t_mc_vv = (0.0);
v_t_mc_vc = (0.0);
v_t_mc_v = (0.0);
v_t_mc_z1 = (0.0);
v_t_mc_z2 = (0.0);
v_t_mc_t0 = (0.0);
v_t_mc_wa = (0.0);
v_t_mc_ca = (0.0);
v_t_mc_sa = (0.0);
v_t_mc_aa = (0.0);
v_t_mc_ba = (0.0);
v_t_mc_ck = (0.0);
v_t_mc_vv = gx_peek(b_vtab, (12.0), (0.0));
v_t_mc_vc = gx_peek(b_vtab, (13.0), (0.0));
if ((((v_t_mc_vc) != (v_p_mc_ltr)) ? 1.0 : 0.0)) {
v_p_mc_ltr = v_t_mc_vc;
v_t_mc_v = (((1.0) - g_vsens) + (g_vsens * v_t_mc_vv));
v_t_mc_z1 = noise_();
v_t_mc_z2 = noise_();
v_p_mc_on = (1.0);
v_t_mc_t0 = (((255.0) * std::pow((2.0), (g_mctu * (0.58333)))) * (((1.0) + ((g_age * v_t_mc_z1) * (0.012)))));
v_p_mc_w0 = (((2.0 * 3.141592653589793) * v_t_mc_t0) / v_fs);
v_p_mc_bend = ((0.1) + ((0.16) * g_mcsn));
v_p_mc_pe = (1.0);
v_p_mc_pd = std::exp(((-(1.0)) / ((((0.012)) * v_fs))));
v_p_mc_r = std::exp(((-(1.0)) / ((((((0.06) * std::pow((5.0), (g_mcdc - (0.4)))) * (((1.0) + ((g_age * v_t_mc_z2) * (0.06)))))) * v_fs))));
v_p_mc_rea = ((v_p_mc_rea * (0.25)) + (1.0));
v_p_mc_ima = (v_p_mc_ima * (0.25));
v_p_mc_amp = v_t_mc_v;
v_p_mc_sat = ((1.0) + ((1.6) * g_mcto));
v_p_mc_ck = (1.0);
v_p_mc_cd = std::exp(((-(1.0)) / ((((0.0005)) * v_fs))));
v_p_mc_clv = ((0.05) + ((0.55) * g_mcsn));
v_p_mc_dsg = ((1.0) + ((7.0) * g_mcdr));
if ((((g_sel) == ((6.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_mc_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_mc_wa = (v_p_mc_w0 * (((1.0) + (v_p_mc_bend * v_p_mc_pe))));
v_t_mc_ca = ((1.0) - ((v_t_mc_wa * v_t_mc_wa) * (0.5)));
v_t_mc_sa = (v_t_mc_wa * (((1.0) - ((v_t_mc_wa * v_t_mc_wa) * (0.16666667)))));
v_t_mc_aa = ((v_p_mc_rea * v_t_mc_ca) - (v_p_mc_ima * v_t_mc_sa));
v_t_mc_ba = ((v_p_mc_rea * v_t_mc_sa) + (v_p_mc_ima * v_t_mc_ca));
v_p_mc_rea = (v_t_mc_aa * v_p_mc_r);
v_p_mc_ima = ((v_t_mc_ba * v_p_mc_r) + (0.0));
v_p_mc_pe = (v_p_mc_pe * v_p_mc_pd);
v_t_mc_ck = ((v_p_mc_ck * v_p_mc_clv) * (((0.5) + ((0.5) * v_nz0))));
v_p_mc_ck = (v_p_mc_ck * v_p_mc_cd);
v_t_mc_y = ((std::tanh((v_p_mc_sat * ((v_p_mc_ima + v_t_mc_ck)))) * (0.8)) * v_p_mc_amp);
if ((((((v_p_mc_rea * v_p_mc_rea) + (v_p_mc_ima * v_p_mc_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_mc_on = (0.0);
}
if ((((g_mcdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_mc_y = (std::tanh((v_t_mc_y * v_p_mc_dsg)) / (((1.0) + ((2.2) * g_mcdr))));
}
}
v_p_mc_gl = (v_p_mc_gl + (((g_mcgl - v_p_mc_gl)) * v_gsm));
v_p_mc_gr = (v_p_mc_gr + (((g_mcgr - v_p_mc_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_mc_y * v_p_mc_gl));
v_mixr = (v_mixr + (v_t_mc_y * v_p_mc_gr));
v_sdin = (v_sdin + (v_t_mc_y * g_mcsd));
v_srin = (v_srin + (v_t_mc_y * g_mcsr));
v_p_mc_pk = gx_max(((std::fabs(v_t_mc_y) * ((v_p_mc_gl + v_p_mc_gr))) * (0.7071)), (v_p_mc_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_mc_pk, (6.0), (0.0));
}
if ((((g_sel) == ((6.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_mc_y;
}
g_mc_on = v_p_mc_on;
g_mc_ltr = v_p_mc_ltr;
g_mc_gl = v_p_mc_gl;
g_mc_gr = v_p_mc_gr;
g_mc_pk = v_p_mc_pk;
g_mc_dsg = v_p_mc_dsg;
g_mc_w0 = v_p_mc_w0;
g_mc_bend = v_p_mc_bend;
g_mc_pe = v_p_mc_pe;
g_mc_pd = v_p_mc_pd;
g_mc_r = v_p_mc_r;
g_mc_rea = v_p_mc_rea;
g_mc_ima = v_p_mc_ima;
g_mc_amp = v_p_mc_amp;
g_mc_sat = v_p_mc_sat;
g_mc_ck = v_p_mc_ck;
g_mc_cd = v_p_mc_cd;
g_mc_clv = v_p_mc_clv;
v_p_lc_on = g_lc_on;
v_p_lc_ltr = g_lc_ltr;
v_p_lc_gl = g_lc_gl;
v_p_lc_gr = g_lc_gr;
v_p_lc_pk = g_lc_pk;
v_p_lc_dsg = g_lc_dsg;
v_p_lc_w0 = g_lc_w0;
v_p_lc_bend = g_lc_bend;
v_p_lc_pe = g_lc_pe;
v_p_lc_pd = g_lc_pd;
v_p_lc_r = g_lc_r;
v_p_lc_rea = g_lc_rea;
v_p_lc_ima = g_lc_ima;
v_p_lc_amp = g_lc_amp;
v_p_lc_sat = g_lc_sat;
v_p_lc_ck = g_lc_ck;
v_p_lc_cd = g_lc_cd;
v_p_lc_clv = g_lc_clv;
v_t_lc_y = (0.0);
v_t_lc_vv = (0.0);
v_t_lc_vc = (0.0);
v_t_lc_v = (0.0);
v_t_lc_z1 = (0.0);
v_t_lc_z2 = (0.0);
v_t_lc_t0 = (0.0);
v_t_lc_wa = (0.0);
v_t_lc_ca = (0.0);
v_t_lc_sa = (0.0);
v_t_lc_aa = (0.0);
v_t_lc_ba = (0.0);
v_t_lc_ck = (0.0);
v_t_lc_vv = gx_peek(b_vtab, (10.0), (0.0));
v_t_lc_vc = gx_peek(b_vtab, (11.0), (0.0));
if ((((v_t_lc_vc) != (v_p_lc_ltr)) ? 1.0 : 0.0)) {
v_p_lc_ltr = v_t_lc_vc;
v_t_lc_v = (((1.0) - g_vsens) + (g_vsens * v_t_lc_vv));
v_t_lc_z1 = noise_();
v_t_lc_z2 = noise_();
v_p_lc_on = (1.0);
v_t_lc_t0 = (((172.0) * std::pow((2.0), (g_lctu * (0.58333)))) * (((1.0) + ((g_age * v_t_lc_z1) * (0.012)))));
v_p_lc_w0 = (((2.0 * 3.141592653589793) * v_t_lc_t0) / v_fs);
v_p_lc_bend = ((0.1) + ((0.16) * g_lcsn));
v_p_lc_pe = (1.0);
v_p_lc_pd = std::exp(((-(1.0)) / ((((0.012)) * v_fs))));
v_p_lc_r = std::exp(((-(1.0)) / ((((((0.07) * std::pow((5.0), (g_lcdc - (0.4)))) * (((1.0) + ((g_age * v_t_lc_z2) * (0.06)))))) * v_fs))));
v_p_lc_rea = ((v_p_lc_rea * (0.25)) + (1.0));
v_p_lc_ima = (v_p_lc_ima * (0.25));
v_p_lc_amp = v_t_lc_v;
v_p_lc_sat = ((1.0) + ((1.6) * g_lcto));
v_p_lc_ck = (1.0);
v_p_lc_cd = std::exp(((-(1.0)) / ((((0.0005)) * v_fs))));
v_p_lc_clv = ((0.05) + ((0.55) * g_lcsn));
v_p_lc_dsg = ((1.0) + ((7.0) * g_lcdr));
if ((((g_sel) == ((5.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_lc_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_lc_wa = (v_p_lc_w0 * (((1.0) + (v_p_lc_bend * v_p_lc_pe))));
v_t_lc_ca = ((1.0) - ((v_t_lc_wa * v_t_lc_wa) * (0.5)));
v_t_lc_sa = (v_t_lc_wa * (((1.0) - ((v_t_lc_wa * v_t_lc_wa) * (0.16666667)))));
v_t_lc_aa = ((v_p_lc_rea * v_t_lc_ca) - (v_p_lc_ima * v_t_lc_sa));
v_t_lc_ba = ((v_p_lc_rea * v_t_lc_sa) + (v_p_lc_ima * v_t_lc_ca));
v_p_lc_rea = (v_t_lc_aa * v_p_lc_r);
v_p_lc_ima = ((v_t_lc_ba * v_p_lc_r) + (0.0));
v_p_lc_pe = (v_p_lc_pe * v_p_lc_pd);
v_t_lc_ck = ((v_p_lc_ck * v_p_lc_clv) * (((0.5) + ((0.5) * v_nz0))));
v_p_lc_ck = (v_p_lc_ck * v_p_lc_cd);
v_t_lc_y = ((std::tanh((v_p_lc_sat * ((v_p_lc_ima + v_t_lc_ck)))) * (0.8)) * v_p_lc_amp);
if ((((((v_p_lc_rea * v_p_lc_rea) + (v_p_lc_ima * v_p_lc_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_lc_on = (0.0);
}
if ((((g_lcdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_lc_y = (std::tanh((v_t_lc_y * v_p_lc_dsg)) / (((1.0) + ((2.2) * g_lcdr))));
}
}
v_p_lc_gl = (v_p_lc_gl + (((g_lcgl - v_p_lc_gl)) * v_gsm));
v_p_lc_gr = (v_p_lc_gr + (((g_lcgr - v_p_lc_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_lc_y * v_p_lc_gl));
v_mixr = (v_mixr + (v_t_lc_y * v_p_lc_gr));
v_sdin = (v_sdin + (v_t_lc_y * g_lcsd));
v_srin = (v_srin + (v_t_lc_y * g_lcsr));
v_p_lc_pk = gx_max(((std::fabs(v_t_lc_y) * ((v_p_lc_gl + v_p_lc_gr))) * (0.7071)), (v_p_lc_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_lc_pk, (5.0), (0.0));
}
if ((((g_sel) == ((5.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_lc_y;
}
g_lc_on = v_p_lc_on;
g_lc_ltr = v_p_lc_ltr;
g_lc_gl = v_p_lc_gl;
g_lc_gr = v_p_lc_gr;
g_lc_pk = v_p_lc_pk;
g_lc_dsg = v_p_lc_dsg;
g_lc_w0 = v_p_lc_w0;
g_lc_bend = v_p_lc_bend;
g_lc_pe = v_p_lc_pe;
g_lc_pd = v_p_lc_pd;
g_lc_r = v_p_lc_r;
g_lc_rea = v_p_lc_rea;
g_lc_ima = v_p_lc_ima;
g_lc_amp = v_p_lc_amp;
g_lc_sat = v_p_lc_sat;
g_lc_ck = v_p_lc_ck;
g_lc_cd = v_p_lc_cd;
g_lc_clv = v_p_lc_clv;
v_p_ht_on = g_ht_on;
v_p_ht_ltr = g_ht_ltr;
v_p_ht_gl = g_ht_gl;
v_p_ht_gr = g_ht_gr;
v_p_ht_pk = g_ht_pk;
v_p_ht_dsg = g_ht_dsg;
v_p_ht_w0 = g_ht_w0;
v_p_ht_bend = g_ht_bend;
v_p_ht_pe = g_ht_pe;
v_p_ht_pd = g_ht_pd;
v_p_ht_r = g_ht_r;
v_p_ht_rea = g_ht_rea;
v_p_ht_ima = g_ht_ima;
v_p_ht_amp = g_ht_amp;
v_p_ht_ne = g_ht_ne;
v_p_ht_nd = g_ht_nd;
v_p_ht_nl = g_ht_nl;
v_p_ht_sat = g_ht_sat;
v_p_ht_ck = g_ht_ck;
v_p_ht_cd = g_ht_cd;
v_p_ht_clv = g_ht_clv;
v_p_ht_nlp = g_ht_nlp;
v_t_ht_y = (0.0);
v_t_ht_vv = (0.0);
v_t_ht_vc = (0.0);
v_t_ht_v = (0.0);
v_t_ht_z1 = (0.0);
v_t_ht_z2 = (0.0);
v_t_ht_t0 = (0.0);
v_t_ht_wa = (0.0);
v_t_ht_ca = (0.0);
v_t_ht_sa = (0.0);
v_t_ht_aa = (0.0);
v_t_ht_ba = (0.0);
v_t_ht_n = (0.0);
v_t_ht_ck = (0.0);
v_t_ht_vv = gx_peek(b_vtab, (8.0), (0.0));
v_t_ht_vc = gx_peek(b_vtab, (9.0), (0.0));
if ((((v_t_ht_vc) != (v_p_ht_ltr)) ? 1.0 : 0.0)) {
v_p_ht_ltr = v_t_ht_vc;
v_t_ht_v = (((1.0) - g_vsens) + (g_vsens * v_t_ht_vv));
v_t_ht_z1 = noise_();
v_t_ht_z2 = noise_();
v_p_ht_on = (1.0);
v_t_ht_t0 = (((182.0) * std::pow((2.0), (g_httu * (0.58333)))) * (((1.0) + ((g_age * v_t_ht_z1) * (0.012)))));
v_p_ht_w0 = (((2.0 * 3.141592653589793) * v_t_ht_t0) / v_fs);
v_p_ht_bend = ((0.28) * (((0.8) + ((0.4) * v_t_ht_v))));
v_p_ht_pe = (1.0);
v_p_ht_pd = std::exp(((-(1.0)) / ((((0.03)) * v_fs))));
v_p_ht_r = std::exp(((-(1.0)) / ((((((0.115) * std::pow((6.0), (g_htdc - (0.4)))) * (((1.0) + ((g_age * v_t_ht_z2) * (0.06)))))) * v_fs))));
v_p_ht_rea = ((v_p_ht_rea * (0.25)) + (1.0));
v_p_ht_ima = (v_p_ht_ima * (0.25));
v_p_ht_amp = v_t_ht_v;
v_p_ht_ne = (1.0);
v_p_ht_nd = std::exp(((-(1.0)) / ((((0.03)) * v_fs))));
v_p_ht_nl = (((g_htsn * g_htsn) * (0.55)) * (((0.6) + ((0.4) * v_t_ht_v))));
v_p_ht_sat = ((1.1) + ((1.3) * g_htto));
v_p_ht_ck = (1.0);
v_p_ht_cd = std::exp(((-(1.0)) / ((((0.0012)) * v_fs))));
v_p_ht_clv = ((0.1) + ((0.35) * g_htto));
v_p_ht_dsg = ((1.0) + ((7.0) * g_htdr));
if ((((g_sel) == ((4.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_ht_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_ht_wa = (v_p_ht_w0 * (((1.0) + (v_p_ht_bend * v_p_ht_pe))));
v_t_ht_ca = ((1.0) - ((v_t_ht_wa * v_t_ht_wa) * (0.5)));
v_t_ht_sa = (v_t_ht_wa * (((1.0) - ((v_t_ht_wa * v_t_ht_wa) * (0.16666667)))));
v_t_ht_aa = ((v_p_ht_rea * v_t_ht_ca) - (v_p_ht_ima * v_t_ht_sa));
v_t_ht_ba = ((v_p_ht_rea * v_t_ht_sa) + (v_p_ht_ima * v_t_ht_ca));
v_p_ht_rea = (v_t_ht_aa * v_p_ht_r);
v_p_ht_ima = ((v_t_ht_ba * v_p_ht_r) + (0.0));
v_p_ht_pe = (v_p_ht_pe * v_p_ht_pd);
v_p_ht_nlp = (v_p_ht_nlp + ((0.12) * ((v_nz0 - v_p_ht_nlp))));
v_t_ht_n = ((v_p_ht_nlp * v_p_ht_ne) * v_p_ht_nl);
v_p_ht_ne = (v_p_ht_ne * v_p_ht_nd);
v_t_ht_ck = (v_p_ht_ck * v_p_ht_clv);
v_p_ht_ck = (v_p_ht_ck * v_p_ht_cd);
v_t_ht_y = (((((std::tanh((v_p_ht_sat * ((v_p_ht_ima + v_t_ht_ck)))) * (0.86)) + v_t_ht_n)) * v_p_ht_amp) * (0.86));
if ((((((v_p_ht_rea * v_p_ht_rea) + (v_p_ht_ima * v_p_ht_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_ht_on = (0.0);
}
if ((((g_htdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_ht_y = (std::tanh((v_t_ht_y * v_p_ht_dsg)) / (((1.0) + ((2.2) * g_htdr))));
}
}
v_p_ht_gl = (v_p_ht_gl + (((g_htgl - v_p_ht_gl)) * v_gsm));
v_p_ht_gr = (v_p_ht_gr + (((g_htgr - v_p_ht_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_ht_y * v_p_ht_gl));
v_mixr = (v_mixr + (v_t_ht_y * v_p_ht_gr));
v_sdin = (v_sdin + (v_t_ht_y * g_htsd));
v_srin = (v_srin + (v_t_ht_y * g_htsr));
v_p_ht_pk = gx_max(((std::fabs(v_t_ht_y) * ((v_p_ht_gl + v_p_ht_gr))) * (0.7071)), (v_p_ht_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_ht_pk, (4.0), (0.0));
}
if ((((g_sel) == ((4.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_ht_y;
}
g_ht_on = v_p_ht_on;
g_ht_ltr = v_p_ht_ltr;
g_ht_gl = v_p_ht_gl;
g_ht_gr = v_p_ht_gr;
g_ht_pk = v_p_ht_pk;
g_ht_dsg = v_p_ht_dsg;
g_ht_w0 = v_p_ht_w0;
g_ht_bend = v_p_ht_bend;
g_ht_pe = v_p_ht_pe;
g_ht_pd = v_p_ht_pd;
g_ht_r = v_p_ht_r;
g_ht_rea = v_p_ht_rea;
g_ht_ima = v_p_ht_ima;
g_ht_amp = v_p_ht_amp;
g_ht_ne = v_p_ht_ne;
g_ht_nd = v_p_ht_nd;
g_ht_nl = v_p_ht_nl;
g_ht_sat = v_p_ht_sat;
g_ht_ck = v_p_ht_ck;
g_ht_cd = v_p_ht_cd;
g_ht_clv = v_p_ht_clv;
g_ht_nlp = v_p_ht_nlp;
v_p_mt_on = g_mt_on;
v_p_mt_ltr = g_mt_ltr;
v_p_mt_gl = g_mt_gl;
v_p_mt_gr = g_mt_gr;
v_p_mt_pk = g_mt_pk;
v_p_mt_dsg = g_mt_dsg;
v_p_mt_w0 = g_mt_w0;
v_p_mt_bend = g_mt_bend;
v_p_mt_pe = g_mt_pe;
v_p_mt_pd = g_mt_pd;
v_p_mt_r = g_mt_r;
v_p_mt_rea = g_mt_rea;
v_p_mt_ima = g_mt_ima;
v_p_mt_amp = g_mt_amp;
v_p_mt_ne = g_mt_ne;
v_p_mt_nd = g_mt_nd;
v_p_mt_nl = g_mt_nl;
v_p_mt_sat = g_mt_sat;
v_p_mt_ck = g_mt_ck;
v_p_mt_cd = g_mt_cd;
v_p_mt_clv = g_mt_clv;
v_p_mt_nlp = g_mt_nlp;
v_t_mt_y = (0.0);
v_t_mt_vv = (0.0);
v_t_mt_vc = (0.0);
v_t_mt_v = (0.0);
v_t_mt_z1 = (0.0);
v_t_mt_z2 = (0.0);
v_t_mt_t0 = (0.0);
v_t_mt_wa = (0.0);
v_t_mt_ca = (0.0);
v_t_mt_sa = (0.0);
v_t_mt_aa = (0.0);
v_t_mt_ba = (0.0);
v_t_mt_n = (0.0);
v_t_mt_ck = (0.0);
v_t_mt_vv = gx_peek(b_vtab, (6.0), (0.0));
v_t_mt_vc = gx_peek(b_vtab, (7.0), (0.0));
if ((((v_t_mt_vc) != (v_p_mt_ltr)) ? 1.0 : 0.0)) {
v_p_mt_ltr = v_t_mt_vc;
v_t_mt_v = (((1.0) - g_vsens) + (g_vsens * v_t_mt_vv));
v_t_mt_z1 = noise_();
v_t_mt_z2 = noise_();
v_p_mt_on = (1.0);
v_t_mt_t0 = (((128.0) * std::pow((2.0), (g_mttu * (0.58333)))) * (((1.0) + ((g_age * v_t_mt_z1) * (0.012)))));
v_p_mt_w0 = (((2.0 * 3.141592653589793) * v_t_mt_t0) / v_fs);
v_p_mt_bend = ((0.3) * (((0.8) + ((0.4) * v_t_mt_v))));
v_p_mt_pe = (1.0);
v_p_mt_pd = std::exp(((-(1.0)) / ((((0.03)) * v_fs))));
v_p_mt_r = std::exp(((-(1.0)) / ((((((0.14) * std::pow((6.0), (g_mtdc - (0.4)))) * (((1.0) + ((g_age * v_t_mt_z2) * (0.06)))))) * v_fs))));
v_p_mt_rea = ((v_p_mt_rea * (0.25)) + (1.0));
v_p_mt_ima = (v_p_mt_ima * (0.25));
v_p_mt_amp = v_t_mt_v;
v_p_mt_ne = (1.0);
v_p_mt_nd = std::exp(((-(1.0)) / ((((0.03)) * v_fs))));
v_p_mt_nl = (((g_mtsn * g_mtsn) * (0.55)) * (((0.6) + ((0.4) * v_t_mt_v))));
v_p_mt_sat = ((1.1) + ((1.3) * g_mtto));
v_p_mt_ck = (1.0);
v_p_mt_cd = std::exp(((-(1.0)) / ((((0.0012)) * v_fs))));
v_p_mt_clv = ((0.1) + ((0.35) * g_mtto));
v_p_mt_dsg = ((1.0) + ((7.0) * g_mtdr));
if ((((g_sel) == ((3.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_mt_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_mt_wa = (v_p_mt_w0 * (((1.0) + (v_p_mt_bend * v_p_mt_pe))));
v_t_mt_ca = ((1.0) - ((v_t_mt_wa * v_t_mt_wa) * (0.5)));
v_t_mt_sa = (v_t_mt_wa * (((1.0) - ((v_t_mt_wa * v_t_mt_wa) * (0.16666667)))));
v_t_mt_aa = ((v_p_mt_rea * v_t_mt_ca) - (v_p_mt_ima * v_t_mt_sa));
v_t_mt_ba = ((v_p_mt_rea * v_t_mt_sa) + (v_p_mt_ima * v_t_mt_ca));
v_p_mt_rea = (v_t_mt_aa * v_p_mt_r);
v_p_mt_ima = ((v_t_mt_ba * v_p_mt_r) + (0.0));
v_p_mt_pe = (v_p_mt_pe * v_p_mt_pd);
v_p_mt_nlp = (v_p_mt_nlp + ((0.12) * ((v_nz0 - v_p_mt_nlp))));
v_t_mt_n = ((v_p_mt_nlp * v_p_mt_ne) * v_p_mt_nl);
v_p_mt_ne = (v_p_mt_ne * v_p_mt_nd);
v_t_mt_ck = (v_p_mt_ck * v_p_mt_clv);
v_p_mt_ck = (v_p_mt_ck * v_p_mt_cd);
v_t_mt_y = (((((std::tanh((v_p_mt_sat * ((v_p_mt_ima + v_t_mt_ck)))) * (0.86)) + v_t_mt_n)) * v_p_mt_amp) * (0.86));
if ((((((v_p_mt_rea * v_p_mt_rea) + (v_p_mt_ima * v_p_mt_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_mt_on = (0.0);
}
if ((((g_mtdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_mt_y = (std::tanh((v_t_mt_y * v_p_mt_dsg)) / (((1.0) + ((2.2) * g_mtdr))));
}
}
v_p_mt_gl = (v_p_mt_gl + (((g_mtgl - v_p_mt_gl)) * v_gsm));
v_p_mt_gr = (v_p_mt_gr + (((g_mtgr - v_p_mt_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_mt_y * v_p_mt_gl));
v_mixr = (v_mixr + (v_t_mt_y * v_p_mt_gr));
v_sdin = (v_sdin + (v_t_mt_y * g_mtsd));
v_srin = (v_srin + (v_t_mt_y * g_mtsr));
v_p_mt_pk = gx_max(((std::fabs(v_t_mt_y) * ((v_p_mt_gl + v_p_mt_gr))) * (0.7071)), (v_p_mt_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_mt_pk, (3.0), (0.0));
}
if ((((g_sel) == ((3.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_mt_y;
}
g_mt_on = v_p_mt_on;
g_mt_ltr = v_p_mt_ltr;
g_mt_gl = v_p_mt_gl;
g_mt_gr = v_p_mt_gr;
g_mt_pk = v_p_mt_pk;
g_mt_dsg = v_p_mt_dsg;
g_mt_w0 = v_p_mt_w0;
g_mt_bend = v_p_mt_bend;
g_mt_pe = v_p_mt_pe;
g_mt_pd = v_p_mt_pd;
g_mt_r = v_p_mt_r;
g_mt_rea = v_p_mt_rea;
g_mt_ima = v_p_mt_ima;
g_mt_amp = v_p_mt_amp;
g_mt_ne = v_p_mt_ne;
g_mt_nd = v_p_mt_nd;
g_mt_nl = v_p_mt_nl;
g_mt_sat = v_p_mt_sat;
g_mt_ck = v_p_mt_ck;
g_mt_cd = v_p_mt_cd;
g_mt_clv = v_p_mt_clv;
g_mt_nlp = v_p_mt_nlp;
v_p_lt_on = g_lt_on;
v_p_lt_ltr = g_lt_ltr;
v_p_lt_gl = g_lt_gl;
v_p_lt_gr = g_lt_gr;
v_p_lt_pk = g_lt_pk;
v_p_lt_dsg = g_lt_dsg;
v_p_lt_w0 = g_lt_w0;
v_p_lt_bend = g_lt_bend;
v_p_lt_pe = g_lt_pe;
v_p_lt_pd = g_lt_pd;
v_p_lt_r = g_lt_r;
v_p_lt_rea = g_lt_rea;
v_p_lt_ima = g_lt_ima;
v_p_lt_amp = g_lt_amp;
v_p_lt_ne = g_lt_ne;
v_p_lt_nd = g_lt_nd;
v_p_lt_nl = g_lt_nl;
v_p_lt_sat = g_lt_sat;
v_p_lt_ck = g_lt_ck;
v_p_lt_cd = g_lt_cd;
v_p_lt_clv = g_lt_clv;
v_p_lt_nlp = g_lt_nlp;
v_t_lt_y = (0.0);
v_t_lt_vv = (0.0);
v_t_lt_vc = (0.0);
v_t_lt_v = (0.0);
v_t_lt_z1 = (0.0);
v_t_lt_z2 = (0.0);
v_t_lt_t0 = (0.0);
v_t_lt_wa = (0.0);
v_t_lt_ca = (0.0);
v_t_lt_sa = (0.0);
v_t_lt_aa = (0.0);
v_t_lt_ba = (0.0);
v_t_lt_n = (0.0);
v_t_lt_ck = (0.0);
v_t_lt_vv = gx_peek(b_vtab, (4.0), (0.0));
v_t_lt_vc = gx_peek(b_vtab, (5.0), (0.0));
if ((((v_t_lt_vc) != (v_p_lt_ltr)) ? 1.0 : 0.0)) {
v_p_lt_ltr = v_t_lt_vc;
v_t_lt_v = (((1.0) - g_vsens) + (g_vsens * v_t_lt_vv));
v_t_lt_z1 = noise_();
v_t_lt_z2 = noise_();
v_p_lt_on = (1.0);
v_t_lt_t0 = (((88.0) * std::pow((2.0), (g_lttu * (0.58333)))) * (((1.0) + ((g_age * v_t_lt_z1) * (0.012)))));
v_p_lt_w0 = (((2.0 * 3.141592653589793) * v_t_lt_t0) / v_fs);
v_p_lt_bend = ((0.32) * (((0.8) + ((0.4) * v_t_lt_v))));
v_p_lt_pe = (1.0);
v_p_lt_pd = std::exp(((-(1.0)) / ((((0.03)) * v_fs))));
v_p_lt_r = std::exp(((-(1.0)) / ((((((0.17) * std::pow((6.0), (g_ltdc - (0.4)))) * (((1.0) + ((g_age * v_t_lt_z2) * (0.06)))))) * v_fs))));
v_p_lt_rea = ((v_p_lt_rea * (0.25)) + (1.0));
v_p_lt_ima = (v_p_lt_ima * (0.25));
v_p_lt_amp = v_t_lt_v;
v_p_lt_ne = (1.0);
v_p_lt_nd = std::exp(((-(1.0)) / ((((0.03)) * v_fs))));
v_p_lt_nl = (((g_ltsn * g_ltsn) * (0.55)) * (((0.6) + ((0.4) * v_t_lt_v))));
v_p_lt_sat = ((1.1) + ((1.3) * g_ltto));
v_p_lt_ck = (1.0);
v_p_lt_cd = std::exp(((-(1.0)) / ((((0.0012)) * v_fs))));
v_p_lt_clv = ((0.1) + ((0.35) * g_ltto));
v_p_lt_dsg = ((1.0) + ((7.0) * g_ltdr));
if ((((g_sel) == ((2.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_lt_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_lt_wa = (v_p_lt_w0 * (((1.0) + (v_p_lt_bend * v_p_lt_pe))));
v_t_lt_ca = ((1.0) - ((v_t_lt_wa * v_t_lt_wa) * (0.5)));
v_t_lt_sa = (v_t_lt_wa * (((1.0) - ((v_t_lt_wa * v_t_lt_wa) * (0.16666667)))));
v_t_lt_aa = ((v_p_lt_rea * v_t_lt_ca) - (v_p_lt_ima * v_t_lt_sa));
v_t_lt_ba = ((v_p_lt_rea * v_t_lt_sa) + (v_p_lt_ima * v_t_lt_ca));
v_p_lt_rea = (v_t_lt_aa * v_p_lt_r);
v_p_lt_ima = ((v_t_lt_ba * v_p_lt_r) + (0.0));
v_p_lt_pe = (v_p_lt_pe * v_p_lt_pd);
v_p_lt_nlp = (v_p_lt_nlp + ((0.12) * ((v_nz0 - v_p_lt_nlp))));
v_t_lt_n = ((v_p_lt_nlp * v_p_lt_ne) * v_p_lt_nl);
v_p_lt_ne = (v_p_lt_ne * v_p_lt_nd);
v_t_lt_ck = (v_p_lt_ck * v_p_lt_clv);
v_p_lt_ck = (v_p_lt_ck * v_p_lt_cd);
v_t_lt_y = (((((std::tanh((v_p_lt_sat * ((v_p_lt_ima + v_t_lt_ck)))) * (0.86)) + v_t_lt_n)) * v_p_lt_amp) * (0.86));
if ((((((v_p_lt_rea * v_p_lt_rea) + (v_p_lt_ima * v_p_lt_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_lt_on = (0.0);
}
if ((((g_ltdr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_lt_y = (std::tanh((v_t_lt_y * v_p_lt_dsg)) / (((1.0) + ((2.2) * g_ltdr))));
}
}
v_p_lt_gl = (v_p_lt_gl + (((g_ltgl - v_p_lt_gl)) * v_gsm));
v_p_lt_gr = (v_p_lt_gr + (((g_ltgr - v_p_lt_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_lt_y * v_p_lt_gl));
v_mixr = (v_mixr + (v_t_lt_y * v_p_lt_gr));
v_sdin = (v_sdin + (v_t_lt_y * g_ltsd));
v_srin = (v_srin + (v_t_lt_y * g_ltsr));
v_p_lt_pk = gx_max(((std::fabs(v_t_lt_y) * ((v_p_lt_gl + v_p_lt_gr))) * (0.7071)), (v_p_lt_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_lt_pk, (2.0), (0.0));
}
if ((((g_sel) == ((2.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_lt_y;
}
g_lt_on = v_p_lt_on;
g_lt_ltr = v_p_lt_ltr;
g_lt_gl = v_p_lt_gl;
g_lt_gr = v_p_lt_gr;
g_lt_pk = v_p_lt_pk;
g_lt_dsg = v_p_lt_dsg;
g_lt_w0 = v_p_lt_w0;
g_lt_bend = v_p_lt_bend;
g_lt_pe = v_p_lt_pe;
g_lt_pd = v_p_lt_pd;
g_lt_r = v_p_lt_r;
g_lt_rea = v_p_lt_rea;
g_lt_ima = v_p_lt_ima;
g_lt_amp = v_p_lt_amp;
g_lt_ne = v_p_lt_ne;
g_lt_nd = v_p_lt_nd;
g_lt_nl = v_p_lt_nl;
g_lt_sat = v_p_lt_sat;
g_lt_ck = v_p_lt_ck;
g_lt_cd = v_p_lt_cd;
g_lt_clv = v_p_lt_clv;
g_lt_nlp = v_p_lt_nlp;
v_p_sd_on = g_sd_on;
v_p_sd_ltr = g_sd_ltr;
v_p_sd_gl = g_sd_gl;
v_p_sd_gr = g_sd_gr;
v_p_sd_pk = g_sd_pk;
v_p_sd_dsg = g_sd_dsg;
v_p_sd_ca = g_sd_ca;
v_p_sd_sa = g_sd_sa;
v_p_sd_cb = g_sd_cb;
v_p_sd_sb = g_sd_sb;
v_p_sd_ra = g_sd_ra;
v_p_sd_rb = g_sd_rb;
v_p_sd_rea = g_sd_rea;
v_p_sd_ima = g_sd_ima;
v_p_sd_reb = g_sd_reb;
v_p_sd_imb = g_sd_imb;
v_p_sd_amp = g_sd_amp;
v_p_sd_ma = g_sd_ma;
v_p_sd_mb = g_sd_mb;
v_p_sd_ne = g_sd_ne;
v_p_sd_nd = g_sd_nd;
v_p_sd_nl = g_sd_nl;
v_p_sd_nn = g_sd_nn;
v_p_sd_hpa = g_sd_hpa;
v_p_sd_lpa = g_sd_lpa;
v_p_sd_hp1 = g_sd_hp1;
v_p_sd_hp2 = g_sd_hp2;
v_p_sd_lp = g_sd_lp;
v_p_sd_lq = g_sd_lq;
v_t_sd_y = (0.0);
v_t_sd_vv = (0.0);
v_t_sd_vc = (0.0);
v_t_sd_v = (0.0);
v_t_sd_z1 = (0.0);
v_t_sd_z2 = (0.0);
v_t_sd_t0 = (0.0);
v_t_sd_aa = (0.0);
v_t_sd_ba = (0.0);
v_t_sd_ab = (0.0);
v_t_sd_bb = (0.0);
v_t_sd_body = (0.0);
v_t_sd_n = (0.0);
v_t_sd_vv = gx_peek(b_vtab, (2.0), (0.0));
v_t_sd_vc = gx_peek(b_vtab, (3.0), (0.0));
if ((((v_t_sd_vc) != (v_p_sd_ltr)) ? 1.0 : 0.0)) {
v_p_sd_ltr = v_t_sd_vc;
v_t_sd_v = (((1.0) - g_vsens) + (g_vsens * v_t_sd_vv));
v_t_sd_z1 = noise_();
v_t_sd_z2 = noise_();
v_p_sd_on = (1.0);
v_t_sd_t0 = (std::pow((2.0), (g_sdtu * (0.58333))) * (((1.0) + ((g_age * v_t_sd_z1) * (0.012)))));
v_p_sd_ca = std::cos((((2.0 * 3.141592653589793) * gx_min(((185.0) * v_t_sd_t0), (v_fs * (0.45)))) / v_fs));
v_p_sd_sa = std::sin((((2.0 * 3.141592653589793) * gx_min(((185.0) * v_t_sd_t0), (v_fs * (0.45)))) / v_fs));
v_p_sd_cb = std::cos((((2.0 * 3.141592653589793) * gx_min(((330.0) * v_t_sd_t0), (v_fs * (0.45)))) / v_fs));
v_p_sd_sb = std::sin((((2.0 * 3.141592653589793) * gx_min(((330.0) * v_t_sd_t0), (v_fs * (0.45)))) / v_fs));
v_p_sd_ra = std::exp(((-(1.0)) / (((((0.07) * (((1.0) + ((g_age * v_t_sd_z2) * (0.08)))))) * v_fs))));
v_p_sd_rb = std::exp(((-(1.0)) / ((((0.04)) * v_fs))));
v_p_sd_rea = ((v_p_sd_rea * (0.25)) + (1.0));
v_p_sd_ima = (v_p_sd_ima * (0.25));
v_p_sd_reb = ((v_p_sd_reb * (0.25)) + (1.0));
v_p_sd_imb = (v_p_sd_imb * (0.25));
v_p_sd_amp = v_t_sd_v;
v_p_sd_ma = ((1.0) - ((0.62) * g_sdto));
v_p_sd_mb = ((0.32) + ((0.68) * g_sdto));
v_p_sd_ne = (1.0);
v_p_sd_nd = std::exp(((-(1.0)) / (((((0.022) * std::pow((7.0), g_sddc))) * v_fs))));
v_p_sd_nl = ((((0.1) + ((1.25) * g_sdsn))) * (((0.7) + ((0.3) * v_t_sd_v))));
v_p_sd_nn = (0.0);
v_p_sd_hpa = (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min(((1500.0) + ((1900.0) * g_sdto)), (v_fs * (0.45)))) / v_fs)))));
v_p_sd_lpa = (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min((9500.0), (v_fs * (0.45)))) / v_fs)))));
v_p_sd_dsg = ((1.0) + ((7.0) * g_sddr));
if ((((g_sel) == ((1.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_sd_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_sd_aa = ((v_p_sd_rea * v_p_sd_ca) - (v_p_sd_ima * v_p_sd_sa));
v_t_sd_ba = ((v_p_sd_rea * v_p_sd_sa) + (v_p_sd_ima * v_p_sd_ca));
v_p_sd_rea = (v_t_sd_aa * v_p_sd_ra);
v_p_sd_ima = ((v_t_sd_ba * v_p_sd_ra) + (0.0));
v_t_sd_ab = ((v_p_sd_reb * v_p_sd_cb) - (v_p_sd_imb * v_p_sd_sb));
v_t_sd_bb = ((v_p_sd_reb * v_p_sd_sb) + (v_p_sd_imb * v_p_sd_cb));
v_p_sd_reb = (v_t_sd_ab * v_p_sd_rb);
v_p_sd_imb = ((v_t_sd_bb * v_p_sd_rb) + (0.0));
v_t_sd_body = (std::tanh(((1.5) * (((v_p_sd_ima * v_p_sd_ma) + (v_p_sd_imb * v_p_sd_mb))))) * (0.85));
v_t_sd_n = v_nz1;
v_p_sd_hp1 = (v_p_sd_hp1 + (v_p_sd_hpa * ((v_t_sd_n - v_p_sd_hp1))));
v_t_sd_n = (v_t_sd_n - v_p_sd_hp1);
v_p_sd_hp2 = (v_p_sd_hp2 + (v_p_sd_hpa * ((v_t_sd_n - v_p_sd_hp2))));
v_t_sd_n = (v_t_sd_n - v_p_sd_hp2);
v_p_sd_lp = (v_p_sd_lp + (v_p_sd_lpa * ((v_t_sd_n - v_p_sd_lp))));
v_p_sd_lq = (v_p_sd_lq + (v_p_sd_lpa * ((v_p_sd_lp - v_p_sd_lq))));
v_p_sd_nn = (v_p_sd_nn + ((0.3) * ((v_p_sd_ne - v_p_sd_nn))));
v_p_sd_ne = (v_p_sd_ne * v_p_sd_nd);
v_t_sd_y = ((((v_t_sd_body + (((v_p_sd_lq * v_p_sd_nn) * v_p_sd_nl) * (3.2)))) * v_p_sd_amp) * (0.74));
if (((((((v_p_sd_ne) < ((0.0002))) ? 1.0 : 0.0)) && ((((((v_p_sd_rea * v_p_sd_rea) + (v_p_sd_ima * v_p_sd_ima))) < ((0.00000004))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_sd_on = (0.0);
}
if ((((g_sddr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_sd_y = (std::tanh((v_t_sd_y * v_p_sd_dsg)) / (((1.0) + ((2.2) * g_sddr))));
}
}
v_p_sd_gl = (v_p_sd_gl + (((g_sdgl - v_p_sd_gl)) * v_gsm));
v_p_sd_gr = (v_p_sd_gr + (((g_sdgr - v_p_sd_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_sd_y * v_p_sd_gl));
v_mixr = (v_mixr + (v_t_sd_y * v_p_sd_gr));
v_sdin = (v_sdin + (v_t_sd_y * g_sdsd));
v_srin = (v_srin + (v_t_sd_y * g_sdsr));
v_p_sd_pk = gx_max(((std::fabs(v_t_sd_y) * ((v_p_sd_gl + v_p_sd_gr))) * (0.7071)), (v_p_sd_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_sd_pk, (1.0), (0.0));
}
if ((((g_sel) == ((1.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_sd_y;
}
g_sd_on = v_p_sd_on;
g_sd_ltr = v_p_sd_ltr;
g_sd_gl = v_p_sd_gl;
g_sd_gr = v_p_sd_gr;
g_sd_pk = v_p_sd_pk;
g_sd_dsg = v_p_sd_dsg;
g_sd_ca = v_p_sd_ca;
g_sd_sa = v_p_sd_sa;
g_sd_cb = v_p_sd_cb;
g_sd_sb = v_p_sd_sb;
g_sd_ra = v_p_sd_ra;
g_sd_rb = v_p_sd_rb;
g_sd_rea = v_p_sd_rea;
g_sd_ima = v_p_sd_ima;
g_sd_reb = v_p_sd_reb;
g_sd_imb = v_p_sd_imb;
g_sd_amp = v_p_sd_amp;
g_sd_ma = v_p_sd_ma;
g_sd_mb = v_p_sd_mb;
g_sd_ne = v_p_sd_ne;
g_sd_nd = v_p_sd_nd;
g_sd_nl = v_p_sd_nl;
g_sd_nn = v_p_sd_nn;
g_sd_hpa = v_p_sd_hpa;
g_sd_lpa = v_p_sd_lpa;
g_sd_hp1 = v_p_sd_hp1;
g_sd_hp2 = v_p_sd_hp2;
g_sd_lp = v_p_sd_lp;
g_sd_lq = v_p_sd_lq;
v_p_bd_on = g_bd_on;
v_p_bd_ltr = g_bd_ltr;
v_p_bd_gl = g_bd_gl;
v_p_bd_gr = g_bd_gr;
v_p_bd_pk = g_bd_pk;
v_p_bd_dsg = g_bd_dsg;
v_p_bd_w0 = g_bd_w0;
v_p_bd_bend = g_bd_bend;
v_p_bd_pe = g_bd_pe;
v_p_bd_pd = g_bd_pd;
v_p_bd_r = g_bd_r;
v_p_bd_rea = g_bd_rea;
v_p_bd_ima = g_bd_ima;
v_p_bd_amp = g_bd_amp;
v_p_bd_ck = g_bd_ck;
v_p_bd_cd = g_bd_cd;
v_p_bd_clv = g_bd_clv;
v_p_bd_lpa = g_bd_lpa;
v_p_bd_lp = g_bd_lp;
v_p_bd_dcb = g_bd_dcb;
v_t_bd_y = (0.0);
v_t_bd_vv = (0.0);
v_t_bd_vc = (0.0);
v_t_bd_v = (0.0);
v_t_bd_z1 = (0.0);
v_t_bd_z2 = (0.0);
v_t_bd_t0 = (0.0);
v_t_bd_wa = (0.0);
v_t_bd_ca = (0.0);
v_t_bd_sa = (0.0);
v_t_bd_aa = (0.0);
v_t_bd_ba = (0.0);
v_t_bd_ck = (0.0);
v_t_bd_u = (0.0);
v_t_bd_vv = gx_peek(b_vtab, (0.0), (0.0));
v_t_bd_vc = gx_peek(b_vtab, (1.0), (0.0));
if ((((v_t_bd_vc) != (v_p_bd_ltr)) ? 1.0 : 0.0)) {
v_p_bd_ltr = v_t_bd_vc;
v_t_bd_v = (((1.0) - g_vsens) + (g_vsens * v_t_bd_vv));
v_t_bd_z1 = noise_();
v_t_bd_z2 = noise_();
v_p_bd_on = (1.0);
v_t_bd_t0 = (((49.0) * std::pow((2.0), (g_bdtu * (0.58333)))) * (((1.0) + ((g_age * v_t_bd_z1) * (0.012)))));
v_p_bd_w0 = (((2.0 * 3.141592653589793) * v_t_bd_t0) / v_fs);
v_p_bd_bend = ((((0.45) + (((2.6) * g_bdsn) * g_bdsn))) * (((0.8) + ((0.4) * v_t_bd_v))));
v_p_bd_pe = (1.0);
v_p_bd_pd = std::exp(((-(1.0)) / ((((((0.012) + ((0.03) * g_bdsn)))) * v_fs))));
v_p_bd_r = std::exp(((-(1.0)) / ((((((0.045) * std::pow((20.0), g_bddc)) * (((1.0) + ((g_age * v_t_bd_z2) * (0.05)))))) * v_fs))));
v_p_bd_rea = ((v_p_bd_rea * (0.25)) + (1.0));
v_p_bd_ima = (v_p_bd_ima * (0.25));
v_p_bd_amp = v_t_bd_v;
v_p_bd_ck = (1.0);
v_p_bd_cd = std::exp(((-(1.0)) / ((((0.0007)) * v_fs))));
v_p_bd_clv = ((((0.05) + (((0.75) * g_bdto) * g_bdto))) * (((0.6) + ((0.4) * v_t_bd_v))));
v_p_bd_lpa = (((1.0) - std::exp(((0.0) - (((2.0 * 3.141592653589793) * gx_min(((300.0) * std::pow((50.0), g_bdto)), (v_fs * (0.45)))) / v_fs)))));
v_p_bd_dsg = ((1.0) + ((7.0) * g_bddr));
if ((((g_sel) == ((0.0))) ? 1.0 : 0.0)) {
v_sc_hit = (1.0);
}
}
if ((((v_p_bd_on) > ((0.5))) ? 1.0 : 0.0)) {
v_t_bd_wa = (v_p_bd_w0 * (((1.0) + (v_p_bd_bend * v_p_bd_pe))));
v_t_bd_ca = ((1.0) - ((v_t_bd_wa * v_t_bd_wa) * (0.5)));
v_t_bd_sa = (v_t_bd_wa * (((1.0) - ((v_t_bd_wa * v_t_bd_wa) * (0.16666667)))));
v_t_bd_aa = ((v_p_bd_rea * v_t_bd_ca) - (v_p_bd_ima * v_t_bd_sa));
v_t_bd_ba = ((v_p_bd_rea * v_t_bd_sa) + (v_p_bd_ima * v_t_bd_ca));
v_p_bd_rea = (v_t_bd_aa * v_p_bd_r);
v_p_bd_ima = ((v_t_bd_ba * v_p_bd_r) + (0.0));
v_p_bd_pe = (v_p_bd_pe * v_p_bd_pd);
v_t_bd_ck = ((v_p_bd_ck * (((0.6) + ((0.4) * v_nz0)))) * v_p_bd_clv);
v_p_bd_ck = (v_p_bd_ck * v_p_bd_cd);
v_t_bd_u = (v_p_bd_ima + v_t_bd_ck);
v_t_bd_u = std::tanh((((1.3) * v_t_bd_u) + (((0.12) * v_t_bd_u) * v_t_bd_u)));
v_p_bd_lp = (v_p_bd_lp + (v_p_bd_lpa * ((v_t_bd_u - v_p_bd_lp))));
v_p_bd_dcb = (v_p_bd_dcb + ((0.0024) * ((v_p_bd_lp - v_p_bd_dcb))));
v_t_bd_y = ((((v_p_bd_lp - v_p_bd_dcb)) * v_p_bd_amp) * (0.92));
if ((((((v_p_bd_rea * v_p_bd_rea) + (v_p_bd_ima * v_p_bd_ima))) < ((0.00000004))) ? 1.0 : 0.0)) {
v_p_bd_on = (0.0);
}
if ((((g_bddr) > ((0.001))) ? 1.0 : 0.0)) {
v_t_bd_y = (std::tanh((v_t_bd_y * v_p_bd_dsg)) / (((1.0) + ((2.2) * g_bddr))));
}
}
v_p_bd_gl = (v_p_bd_gl + (((g_bdgl - v_p_bd_gl)) * v_gsm));
v_p_bd_gr = (v_p_bd_gr + (((g_bdgr - v_p_bd_gr)) * v_gsm));
v_mixl = (v_mixl + (v_t_bd_y * v_p_bd_gl));
v_mixr = (v_mixr + (v_t_bd_y * v_p_bd_gr));
v_sdin = (v_sdin + (v_t_bd_y * g_bdsd));
v_srin = (v_srin + (v_t_bd_y * g_bdsr));
v_p_bd_pk = gx_max(((std::fabs(v_t_bd_y) * ((v_p_bd_gl + v_p_bd_gr))) * (0.7071)), (v_p_bd_pk * v_pkd));
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_bd_pk, (0.0), (0.0));
}
if ((((g_sel) == ((0.0))) ? 1.0 : 0.0)) {
v_sc_x = v_t_bd_y;
}
g_bd_on = v_p_bd_on;
g_bd_ltr = v_p_bd_ltr;
g_bd_gl = v_p_bd_gl;
g_bd_gr = v_p_bd_gr;
g_bd_pk = v_p_bd_pk;
g_bd_dsg = v_p_bd_dsg;
g_bd_w0 = v_p_bd_w0;
g_bd_bend = v_p_bd_bend;
g_bd_pe = v_p_bd_pe;
g_bd_pd = v_p_bd_pd;
g_bd_r = v_p_bd_r;
g_bd_rea = v_p_bd_rea;
g_bd_ima = v_p_bd_ima;
g_bd_amp = v_p_bd_amp;
g_bd_ck = v_p_bd_ck;
g_bd_cd = v_p_bd_cd;
g_bd_clv = v_p_bd_clv;
g_bd_lpa = v_p_bd_lpa;
g_bd_lp = v_p_bd_lp;
g_bd_dcb = v_p_bd_dcb;
v_p_scp = g_scpos;
v_p_scc = g_sccnt;
v_p_scn = g_scmn;
v_p_scx = g_scmx;
v_p_hits = g_schits;
if ((((v_sc_hit) > ((0.5))) ? 1.0 : 0.0)) {
v_p_scp = (0.0);
v_p_scc = (0.0);
v_p_hits = (v_p_hits + (1.0));
}
if ((((v_p_scp) < ((240.0))) ? 1.0 : 0.0)) {
if ((((v_p_scc) < ((0.5))) ? 1.0 : 0.0)) {
v_p_scn = v_sc_x;
v_p_scx = v_sc_x;
} else {
v_p_scn = gx_min(v_p_scn, v_sc_x);
v_p_scx = gx_max(v_p_scx, v_sc_x);
}
v_p_scc = (v_p_scc + (1.0));
if ((((v_p_scc) >= (g_scdiv)) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_scn, ((32.0) + (v_p_scp * (2.0))), (0.0));
gx_poke(b_meter, v_p_scx, (((32.0) + (v_p_scp * (2.0))) + (1.0)), (0.0));
v_p_scp = (v_p_scp + (1.0));
v_p_scc = (0.0);
}
}
g_scpos = v_p_scp;
g_sccnt = v_p_scc;
g_scmn = v_p_scn;
g_scmx = v_p_scx;
g_schits = v_p_hits;
gx_poke(b_meter, v_p_scp, (22.0), (0.0));
gx_poke(b_meter, v_p_hits, (23.0), (0.0));
v_x_dwi = g_dwi;
v_x_dtime = g_dtime;
v_x_dlpl = g_dlpl;
v_x_dlpr = g_dlpr;
v_x_rwi = g_rwi;
v_x_awi = g_awi;
v_x_rl0 = g_rl0;
v_x_rl1 = g_rl1;
v_x_rl2 = g_rl2;
v_x_rl3 = g_rl3;
v_dbeats = (((((g_dlydiv) < ((0.5))) ? 1.0 : 0.0)) ? ((0.25)) : (((((((g_dlydiv) < ((1.5))) ? 1.0 : 0.0)) ? (((1.0) / (3.0))) : (((((((g_dlydiv) < ((2.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_dlydiv) < ((3.5))) ? 1.0 : 0.0)) ? (((2.0) / (3.0))) : (((((((g_dlydiv) < ((4.5))) ? 1.0 : 0.0)) ? ((0.75)) : (((((((g_dlydiv) < ((5.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_dlydiv) < ((6.5))) ? 1.0 : 0.0)) ? ((1.5)) : ((2.0)))))))))))))))))))));
v_dtgt = gx_min((((v_dbeats * (60.0)) / gx_max(g_tempo, (20.0))) * v_fs), (191000.0));
v_dtm2 = (v_x_dtime + (((v_dtgt - v_x_dtime)) * (0.0003)));
v_x_dtime = v_dtm2;
v_dw = std::fmod(((v_x_dwi + (1.0))), (192000.0));
v_x_dwi = v_dw;
v_drd = (v_dw - v_dtm2);
if ((((v_drd) < ((0.0))) ? 1.0 : 0.0)) {
v_drd = (v_drd + (192000.0));
}
v_di0 = std::floor(v_drd);
v_df0 = (v_drd - v_di0);
v_di1 = std::fmod(((v_di0 + (1.0))), (192000.0));
v_dol2 = ((gx_peek(b_dyl, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyl, v_di1, (0.0)) * v_df0));
v_dor2 = ((gx_peek(b_dyr, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyr, v_di1, (0.0)) * v_df0));
v_dtc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((1200.0) + (((13000.0) * g_dlytone) * g_dlytone)))))) / v_fs)));
v_x_dlpl = (v_x_dlpl + (((v_dol2 - v_x_dlpl)) * v_dtc));
v_x_dlpr = (v_x_dlpr + (((v_dor2 - v_x_dlpr)) * v_dtc));
v_dfb = (g_dlyfb * (0.93));
v_wdl = (0.0);
v_wdr = (0.0);
if ((((g_dlypp) > ((0.5))) ? 1.0 : 0.0)) {
v_wdl = (v_sdin + (v_dfb * v_x_dlpr));
v_wdr = (v_dfb * v_x_dlpl);
} else {
v_wdl = (v_sdin + (v_dfb * v_x_dlpl));
v_wdr = (v_sdin + (v_dfb * v_x_dlpr));
}
gx_poke(b_dyl, std::tanh(v_wdl), v_dw, (0.0));
gx_poke(b_dyr, std::tanh(v_wdr), v_dw, (0.0));
v_rsc = (v_fs / (48000.0));
v_rin = (v_srin * (0.5));
v_aw = std::fmod(((v_x_awi + (1.0))), (2048.0));
v_x_awi = v_aw;
v_la = std::floor(((142.0) * v_rsc));
v_va = gx_peek(b_apa, std::fmod((((v_aw - v_la) + (2048.0))), (2048.0)), (0.0));
v_ya = (v_va - ((0.6) * v_rin));
gx_poke(b_apa, (v_rin + ((0.6) * v_ya)), v_aw, (0.0));
v_lb = std::floor(((379.0) * v_rsc));
v_vb2 = gx_peek(b_apb, std::fmod((((v_aw - v_lb) + (2048.0))), (2048.0)), (0.0));
v_yb = (v_vb2 - ((0.6) * v_ya));
gx_poke(b_apb, (v_ya + ((0.6) * v_yb)), v_aw, (0.0));
v_rw = std::fmod(((v_x_rwi + (1.0))), (8192.0));
v_x_rwi = v_rw;
v_n0 = std::floor(((1687.0) * v_rsc));
v_n1 = std::floor(((1999.0) * v_rsc));
v_n2 = std::floor(((2371.0) * v_rsc));
v_n3 = std::floor(((2753.0) * v_rsc));
v_q0 = gx_peek(b_rv0, std::fmod((((v_rw - v_n0) + (8192.0))), (8192.0)), (0.0));
v_q1 = gx_peek(b_rv1, std::fmod((((v_rw - v_n1) + (8192.0))), (8192.0)), (0.0));
v_q2 = gx_peek(b_rv2, std::fmod((((v_rw - v_n2) + (8192.0))), (8192.0)), (0.0));
v_q3 = gx_peek(b_rv3, std::fmod((((v_rw - v_n3) + (8192.0))), (8192.0)), (0.0));
v_rdc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((16000.0) - ((14500.0) * g_revdamp)))))) / v_fs)));
v_x_rl0 = (v_x_rl0 + (((v_q0 - v_x_rl0)) * v_rdc));
v_x_rl1 = (v_x_rl1 + (((v_q1 - v_x_rl1)) * v_rdc));
v_x_rl2 = (v_x_rl2 + (((v_q2 - v_x_rl2)) * v_rdc));
v_x_rl3 = (v_x_rl3 + (((v_q3 - v_x_rl3)) * v_rdc));
v_rtime = ((0.25) + (((5.75) * g_revsize) * g_revsize));
v_g0 = (v_x_rl0 * std::pow((10.0), (((((0.0) - (3.0))) * v_n0) / ((v_fs * v_rtime)))));
v_g1 = (v_x_rl1 * std::pow((10.0), (((((0.0) - (3.0))) * v_n1) / ((v_fs * v_rtime)))));
v_g2 = (v_x_rl2 * std::pow((10.0), (((((0.0) - (3.0))) * v_n2) / ((v_fs * v_rtime)))));
v_g3 = (v_x_rl3 * std::pow((10.0), (((((0.0) - (3.0))) * v_n3) / ((v_fs * v_rtime)))));
v_hs = (((((v_g0 + v_g1) + v_g2) + v_g3)) * (0.5));
gx_poke(b_rv0, ((v_yb + v_g0) - v_hs), v_rw, (0.0));
gx_poke(b_rv1, ((v_yb + v_g1) - v_hs), v_rw, (0.0));
gx_poke(b_rv2, ((v_yb + v_g2) - v_hs), v_rw, (0.0));
gx_poke(b_rv3, ((v_yb + v_g3) - v_hs), v_rw, (0.0));
v_busl = ((v_mixl + (g_dlyret * v_x_dlpl)) + ((g_revret * (0.9)) * ((v_x_rl0 + v_x_rl2))));
v_busr = ((v_mixr + (g_dlyret * v_x_dlpr)) + ((g_revret * (0.9)) * ((v_x_rl1 + v_x_rl3))));
g_dwi = v_x_dwi;
g_dtime = v_x_dtime;
g_dlpl = v_x_dlpl;
g_dlpr = v_x_dlpr;
g_rwi = v_x_rwi;
g_awi = v_x_awi;
g_rl0 = v_x_rl0;
g_rl1 = v_x_rl1;
g_rl2 = v_x_rl2;
g_rl3 = v_x_rl3;
v_x_drlp = g_drlp;
v_x_drrp = g_drrp;
v_x_ddcl = g_ddcl;
v_x_ddcr = g_ddcr;
v_x_cenv = g_cenv;
v_x_cgr = g_cgr;
v_x_lofc = g_lofc;
v_x_lofl = g_lofl;
v_x_lofr = g_lofr;
if ((((g_drvon) > ((0.5))) ? 1.0 : 0.0)) {
v_dgn = ((1.0) + (g_drv * (10.0)));
v_dbias = ((0.12) * g_drv);
v_dlpc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((900.0) + (((17000.0) * g_drvtone) * g_drvtone)))))) / v_fs)));
v_ddcc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (10.0)))) / v_fs)));
v_dmk = ((1.0) / (((1.0) + (g_drv * (2.4)))));
v_dsl = (std::tanh(((v_busl * v_dgn) + v_dbias)) - std::tanh(v_dbias));
v_x_drlp = (v_x_drlp + (((v_dsl - v_x_drlp)) * v_dlpc));
v_x_ddcl = (v_x_ddcl + (((v_x_drlp - v_x_ddcl)) * v_ddcc));
v_busl = (((v_x_drlp - v_x_ddcl)) * v_dmk);
v_dsr = (std::tanh(((v_busr * v_dgn) + v_dbias)) - std::tanh(v_dbias));
v_x_drrp = (v_x_drrp + (((v_dsr - v_x_drrp)) * v_dlpc));
v_x_ddcr = (v_x_ddcr + (((v_x_drrp - v_x_ddcr)) * v_ddcc));
v_busr = (((v_x_drrp - v_x_ddcr)) * v_dmk);
}
v_cgn = (1.0);
if ((((g_cmpon) > ((0.5))) ? 1.0 : 0.0)) {
v_cdet = gx_max(std::fabs(v_busl), std::fabs(v_busr));
v_catk = ((1.0) - std::exp(((-(1.0)) / (((0.012) * v_fs)))));
v_crls = ((1.0) - std::exp(((-(1.0)) / (((((0.05) + ((0.6) * g_cmprel))) * v_fs)))));
v_x_cenv = (v_x_cenv + (((v_cdet - v_x_cenv)) * ((((((v_cdet) > (v_x_cenv)) ? 1.0 : 0.0)) ? (v_catk) : (v_crls)))));
v_cth = std::pow((10.0), (((((0.0) - (4.0)) - ((24.0) * g_cmp))) / (20.0)));
v_crt = ((1.0) + ((5.0) * g_cmp));
v_cgt = (1.0);
if ((((v_x_cenv) > (v_cth)) ? 1.0 : 0.0)) {
v_cgt = std::pow((v_x_cenv / v_cth), (((1.0) / v_crt) - (1.0)));
}
v_x_cgr = (v_x_cgr + (((v_cgt - v_x_cgr)) * ((((((v_cgt) < (v_x_cgr)) ? 1.0 : 0.0)) ? (((1.0) - std::exp(((-(1.0)) / (((0.004) * v_fs)))))) : (v_crls)))));
v_cgn = (v_x_cgr * std::pow((10.0), ((((2.0) + ((8.0) * g_cmp))) / (20.0))));
v_busl = (v_busl * v_cgn);
v_busr = (v_busr * v_cgn);
}
if ((((g_lofon) > ((0.5))) ? 1.0 : 0.0)) {
v_lfs = ((22050.0) * std::pow((0.1), g_lofrate));
v_lst = std::pow((2.0), ((16.0) - ((12.0) * g_lofbits)));
v_x_lofc = (v_x_lofc + (v_lfs / v_fs));
if ((((v_x_lofc) >= ((1.0))) ? 1.0 : 0.0)) {
v_x_lofc = (v_x_lofc - std::floor(v_x_lofc));
v_x_lofl = (std::floor(((v_busl * v_lst) + (0.5))) / v_lst);
v_x_lofr = (std::floor(((v_busr * v_lst) + (0.5))) / v_lst);
}
v_busl = v_x_lofl;
v_busr = v_x_lofr;
}
g_drlp = v_x_drlp;
g_drrp = v_x_drrp;
g_ddcl = v_x_ddcl;
g_ddcr = v_x_ddcr;
g_cenv = v_x_cenv;
g_cgr = v_x_cgr;
g_lofc = v_x_lofc;
g_lofl = v_x_lofl;
g_lofr = v_x_lofr;
v_oll = f_softlim((v_busl * g_master));
v_orl = f_softlim((v_busr * g_master));
out_[0] = v_oll;
out_[1] = v_orl;
v_p_ol = gx_max(std::fabs(v_oll), (g_ol * v_pkd));
v_p_or = gx_max(std::fabs(v_orl), (g_orr * v_pkd));
g_ol = v_p_ol;
g_orr = v_p_or;
if ((((v_mt) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_meter, v_p_ol, (19.0), (0.0));
gx_poke(b_meter, v_p_or, (20.0), (0.0));
gx_poke(b_meter, v_cgn, (21.0), (0.0));
gx_poke(b_meter, v_fs, (18.0), (0.0));
}
g_alive = (0.0);
}
}
