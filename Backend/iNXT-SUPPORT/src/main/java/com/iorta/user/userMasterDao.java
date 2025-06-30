package com.iorta.user;
import com.iorta.user.userRoleDao;



import jakarta.persistence.*;
@Entity
@Table(name = "tm_user_master")
public class userMasterDao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "um_id")
    private Long id;

    @Column(name = "um_code")
    private String umCode;

    @Column(name = "um_password")
    private String password;

    @Column(name = "um_email_id")
    private String email;

    @Column(name = "um_role_id")
    private Integer roleId;

    @Column(name = "um_frz_flag")
    private String frozenFlag; // 'N' or 'Y'

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getUmCode() {
		return umCode;
	}

	public void setUmCode(String umCode) {
		this.umCode = umCode;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public Integer getRoleId() {
		return roleId;
	}

	public void setRoleId(Integer roleId) {
		this.roleId = roleId;
	}

	public String getFrozenFlag() {
		return frozenFlag;
	}

	public void setFrozenFlag(String frozenFlag) {
		this.frozenFlag = frozenFlag;
	}

  
}
