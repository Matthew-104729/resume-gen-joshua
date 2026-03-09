function formatBoldText(text) {
  if (!text) return ''

  const parts = []
  let lastIndex = 0
  const regex = /\*\*(.*?)\*\*/g
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: text.substring(lastIndex, match.index), key: `text-${lastIndex}` })
    }
    parts.push({ type: 'bold', content: match[1], key: `bold-${match.index}` })
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', content: text.substring(lastIndex), key: `text-${lastIndex}` })
  }

  if (parts.length === 0) {
    return text
  }

  return parts.map(part =>
    part.type === 'bold'
      ? <strong key={part.key}>{part.content}</strong>
      : part.content
  )
}

function formatTechnicalSkills(text) {
  if (!text) return ''

  const cleanedText = text.replace(/\*\*/g, '')
  const lines = cleanedText.split('\n')

  return lines.map((line, lineIndex) => {
    if (!line.trim()) {
      return lineIndex < lines.length - 1 ? <br key={lineIndex} /> : null
    }

    const colonIndex = line.indexOf(':')
    if (colonIndex !== -1) {
      const beforeColon = line.substring(0, colonIndex)
      const afterColon = line.substring(colonIndex)
      return (
        <span key={lineIndex}>
          <strong>{beforeColon}</strong>{afterColon}
          {lineIndex < lines.length - 1 && <br />}
        </span>
      )
    }

    return (
      <span key={lineIndex}>
        {line}
        {lineIndex < lines.length - 1 && <br />}
      </span>
    )
  })
}

const COLORS = {
  navy: '#1b2a4a',
  gold: '#c9a84c',
  sidebarText: '#4b5563',
  sidebarHeading: '#1b2a4a',
  sidebarMuted: '#6b7280',
  sidebarBorder: '#e5e7eb',
  mainHeading: '#1b2a4a',
  mainText: '#374151',
  mainMuted: '#6b7280',
  divider: '#e5e7eb',
  white: '#ffffff',
}

function SidebarSectionTitle({ children }) {
  return (
    <h2 style={{
      fontSize: '10px',
      fontWeight: 700,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: COLORS.gold,
      marginBottom: '10px',
      paddingBottom: '6px',
      borderBottom: '1px solid #e5e7eb',
    }}>
      {children}
    </h2>
  )
}

function MainSectionTitle({ children }) {
  return (
    <h2 style={{
      fontSize: '12px',
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: COLORS.navy,
      marginBottom: '14px',
      paddingBottom: '8px',
      borderBottom: `2px solid ${COLORS.gold}`,
    }}>
      {children}
    </h2>
  )
}

function ResumeDocument({ resumeData }) {
  const { personalInfo, summary, experiences, technicalSkills, education, certifications } = resumeData

  return (
    <div
      className="resume-document"
      style={{
        minHeight: '11in',
        display: 'flex',
        backgroundColor: COLORS.white,
      }}
    >
      {/* ─── Sidebar ─── */}
      <div style={{
        width: '34%',
        color: COLORS.sidebarText,
        padding: '36px 22px',
        flexShrink: 0,
        borderRight: `1px solid #e5e7eb`,
      }}>
        {/* Name */}
        {personalInfo.name && (
          <h1 style={{
            color: COLORS.navy,
            fontSize: '22px',
            fontWeight: 700,
            lineHeight: 1.2,
            margin: 0,
          }}>
            {personalInfo.name}
          </h1>
        )}

        {/* Position */}
        {personalInfo.position && (
          <p style={{
            color: COLORS.gold,
            fontSize: '11px',
            fontWeight: 600,
            marginTop: '8px',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            lineHeight: 1.4,
          }}>
            {personalInfo.position}
          </p>
        )}

        {/* Gold accent bar */}
        <div style={{
          width: '36px',
          height: '2px',
          backgroundColor: COLORS.gold,
          margin: '22px 0',
        }} />

        {/* Contact */}
        <div style={{ marginBottom: '18px' }}>
          <SidebarSectionTitle>Contact</SidebarSectionTitle>
          <div style={{ fontSize: '10.5px', lineHeight: 1.6 }}>
            {personalInfo.address && (
              <div style={{ marginBottom: '10px' }}>
                <div style={{ color: COLORS.sidebarMuted, fontSize: '8.5px', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '2px' }}>
                  Location
                </div>
                <div style={{ color: COLORS.sidebarHeading }}>{personalInfo.address}</div>
              </div>
            )}
            {personalInfo.account && (
              <div style={{ marginBottom: '10px' }}>
                <div style={{ color: COLORS.sidebarMuted, fontSize: '8.5px', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '2px' }}>
                  Email
                </div>
                <div style={{ color: COLORS.sidebarHeading, wordBreak: 'break-all' }}>{personalInfo.account}</div>
              </div>
            )}
            {personalInfo.phone && (
              <div style={{ marginBottom: '10px' }}>
                <div style={{ color: COLORS.sidebarMuted, fontSize: '8.5px', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '2px' }}>
                  Phone
                </div>
                <div style={{ color: COLORS.sidebarHeading }}>{personalInfo.phone}</div>
              </div>
            )}
            {personalInfo.github && (
              <div>
                <div style={{ color: COLORS.sidebarMuted, fontSize: '8.5px', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '2px' }}>
                  GitHub
                </div>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.sidebarHeading, wordBreak: 'break-all', fontSize: '10.5px', textDecoration: 'none' }}>
                  {personalInfo.github.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Technical Skills */}
        {technicalSkills && technicalSkills.trim() && (
          <div className="sidebar-skills" style={{ marginBottom: '18px' }}>
            <SidebarSectionTitle>Skills</SidebarSectionTitle>
            <div style={{ fontSize: '10.5px', lineHeight: 1.55, color: COLORS.sidebarText }}>
              {formatTechnicalSkills(technicalSkills)}
            </div>
          </div>
        )}

        {/* Education */}
        {education && education.some(edu => edu.university || edu.major) && (
          <div style={{ marginBottom: '18px' }}>
            <SidebarSectionTitle>Education</SidebarSectionTitle>
            {education.map((edu, index) => {
              if (!edu.university && !edu.major) return null
              return (
                <div key={index} style={{ marginBottom: index < education.length - 1 ? '12px' : '0' }}>
                  {edu.university && (
                    <div style={{ fontSize: '11px', fontWeight: 600, color: COLORS.sidebarHeading, lineHeight: 1.55 }}>
                      {edu.university}
                    </div>
                  )}
                  {edu.major && (
                    <div style={{ fontSize: '10px', color: COLORS.sidebarMuted, marginTop: '3px', lineHeight: 1.55 }}>
                      {edu.major}
                    </div>
                  )}
                  {(edu.startYear || edu.graduateYear) && (
                    <div style={{ fontSize: '10px', color: COLORS.gold, marginTop: '4px', fontWeight: 600 }}>
                      {edu.startYear}{edu.startYear && edu.graduateYear ? ' – ' : ''}{edu.graduateYear}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Certifications */}
        {certifications && certifications.length > 0 && certifications.some(cert => cert.major) && (
          <div>
            <SidebarSectionTitle>Certifications</SidebarSectionTitle>
            {certifications.map((cert, index) => {
              if (!cert.major) return null
              return (
                <div key={index} style={{ marginBottom: index < certifications.length - 1 ? '10px' : '0' }}>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: COLORS.sidebarHeading, lineHeight: 1.35 }}>
                    {cert.major}
                  </div>
                  {cert.issueDate && (
                    <div style={{ fontSize: '10px', color: COLORS.gold, marginTop: '3px', fontWeight: 600 }}>
                      {cert.issueDate}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* ─── Main Content ─── */}
      <div style={{
        width: '66%',
        padding: '36px 32px',
        backgroundColor: COLORS.white,
      }}>
        {/* Summary / Profile */}
        {summary && summary.trim() && (
          <section style={{ marginBottom: '18px' }}>
            <MainSectionTitle>Profile</MainSectionTitle>
            <p style={{
              fontSize: '11.5px',
              lineHeight: 1.55,
              color: COLORS.mainText,
              margin: 0,
              whiteSpace: 'pre-wrap',
            }}>
              {summary.split('\n').map((line, lineIndex, arr) => (
                <span key={lineIndex}>
                  {formatBoldText(line)}
                  {lineIndex < arr.length - 1 && <br />}
                </span>
              ))}
            </p>
          </section>
        )}

        {/* Professional Experience */}
        {experiences && experiences.some(exp => exp.company || exp.title) && (
          <section>
            <MainSectionTitle>Experience</MainSectionTitle>
            <div>
              {experiences.map((exp, index) => {
                if (!exp.company && !exp.title) return null
                const hasBullets = Array.isArray(exp.bullets) && exp.bullets.some(b => b && b.trim())
                const isLast = index === experiences.filter(e => e.company || e.title).length - 1

                return (
                  <div key={index} style={{
                    marginBottom: isLast ? 0 : '12px',
                    paddingBottom: isLast ? 0 : '12px',
                    borderBottom: isLast ? 'none' : `1px solid ${COLORS.divider}`,
                  }}>
                    {/* Job title */}
                    {exp.title && (
                      <h3 style={{
                        fontSize: '12.5px',
                        fontWeight: 700,
                        color: COLORS.mainHeading,
                        margin: 0,
                        lineHeight: 1.3,
                      }}>
                        {exp.title}
                      </h3>
                    )}

                    {/* Company + Dates row */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      marginTop: '3px',
                    }}>
                      {exp.company && (
                        <span style={{
                          fontSize: '11px',
                          color: COLORS.mainMuted,
                          fontStyle: 'italic',
                        }}>
                          {exp.company}
                        </span>
                      )}
                      {(exp.start || exp.end) && (
                        <span style={{
                          fontSize: '10px',
                          color: COLORS.gold,
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          marginLeft: '12px',
                        }}>
                          {exp.start}{exp.start && exp.end ? ' \u2013 ' : ''}{exp.end}
                        </span>
                      )}
                    </div>

                    {/* Bullet points */}
                    {hasBullets && (
                      <ul style={{
                        margin: '8px 0 0 0',
                        padding: 0,
                        listStyleType: 'none',
                      }}>
                        {exp.bullets
                          .filter(bullet => bullet && bullet.trim())
                          .map((bullet, bulletIndex) => (
                            <li
                              key={bulletIndex}
                              style={{
                                fontSize: '11px',
                                lineHeight: 1.55,
                                color: '#4b5563',
                                marginBottom: '4px',
                                paddingLeft: '16px',
                                position: 'relative',
                              }}
                            >
                              <span style={{
                                position: 'absolute',
                                left: '2px',
                                top: '5px',
                                width: '5px',
                                height: '5px',
                                backgroundColor: COLORS.gold,
                                borderRadius: '50%',
                                display: 'inline-block',
                              }} />
                              {formatBoldText(bullet)}
                            </li>
                          ))}
                      </ul>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default ResumeDocument
